# frozen_string_literal: true

require "json"
require "date"
require "yaml"

# Check the static Jekyll index and its generated artwork without a network request.
root = File.expand_path("..", __dir__)
read = ->(path) { File.read(File.join(root, path), encoding: "UTF-8") }
areas = JSON.parse(read.call("_data/crypto_notes.json"))
topics = areas.flat_map { |area| area.fetch("topics") }
notes = topics.flat_map { |topic| topic.fetch("notes") }
by_id = notes.to_h { |note| [note.fetch("id"), note] }
map = read.call("_includes/crypto-notes.svg")

abort "Check the cover taxonomy" unless areas.size == 7 && topics.size == 23
abort "Check for duplicate/missing folders" unless notes.size == 222 && by_id.keys.sort == (1..222).to_a
abort "Map and note IDs differ" unless map.scan(/<circle data-id="(\d+)"/).flatten.map(&:to_i).sort == by_id.keys.sort
citations = notes.flat_map { |note| note.fetch("cites", []).map { |id| [note.fetch("id"), id] } }
citations.each do |from, to|
  abort "Missing source for citation" unless by_id.fetch(from)["slug"] && by_id.fetch(to)["slug"]
end
abort "Map citations differ" unless map.scan(/data-link="(\d+) (\d+)"/).map { |pair| pair.map(&:to_i) }.sort == citations.sort

counts = notes.map { |note| note.fetch("files") }.sort
abort "File counts differ from article" unless counts.sum == 192_966 && by_id[1]["files"] == 110_162 && counts[110, 2].sum == 194
{ "pdf" => 210, "svg" => 200, "lean" => 222 }.each do |type, expected|
  abort "Check #{type} count" unless notes.count { |note| note.fetch(type).positive? } == expected
end

abort "Missing homepage link" unless read.call("index.md").include?("'/frontier-drops/' | relative_url")
layout = read.call("_layouts/frontier.html")
abort "Check free signup links in the header and About" unless layout.include?("'/frontier-drops/subscribe/' | relative_url") &&
  layout.scan('href="{{ newsletter_url }}"').size == 2 && layout.scan('>Subscribe for Free<').size == 2
signup = read.call("frontier-drops/subscribe/index.html")
abort "Check free plan guidance, Substack form and fallback" unless signup.include?('src="https://eldefrawy.substack.com/embed"') &&
  signup.include?('href="https://eldefrawy.substack.com/subscribe"') && signup.include?("choose <strong>Free</strong>")
abort "Keep Atom available to readers through discovery only" unless layout.include?('rel="alternate" type="application/atom+xml"') &&
  layout.scan('/frontier-drops/feed.xml').size == 1
%w[index.html feed.xml].each do |page|
  abort "Drops must be newest first" unless read.call("frontier-drops/#{page}").match?(/site\.drops\s*\|\s*sort: ['"]date['"]\s*\|\s*reverse/)
end

art = read.call("_includes/drop-art.html").scan(/{% when '([^']+)' %}/).flatten
drops = Dir.glob("_drops/*.md", base: root).to_h do |path|
  data = YAML.safe_load(read.call(path).split(/^---\s*$/, 3).fetch(1), permitted_classes: [Date, Time])
  slug = File.basename(path, ".md")
  events = data.fetch("updates")
  dates = events.map do |event|
    day = event.fetch("date")
    abort "Use a quoted ISO date for #{slug}" unless day.is_a?(String) && Date.iso8601(day).iso8601 == day
    abort "Missing event source for #{slug}" unless event.fetch("url").start_with?("https://")
    %w[title source text].each do |key|
      abort "Empty event #{key} in #{slug}" if event.fetch(key).strip.empty?
    end
    day
  end
  abort "Missing release event for #{slug}" unless dates.include?(data.fetch("date").strftime("%F"))
  abort "Order events newest first for #{slug}" unless dates == dates.sort.reverse
  abort "Repeated events for #{slug}" unless events.uniq { |e| e.values_at("date", "title") }.size == events.size
  if data["layout"] == "brief"
    %w[summary expected interesting surprised checks].each do |section|
      abort "Missing navigation target #{section} for #{slug}" unless read.call(path).include?("{##{section}}")
    end
    abort "Missing comparison in #{slug}" unless read.call(path).match?(/^\| *---/)
    abort "Missing illustration for #{slug}" unless art.include?(data.fetch("art"))
    abort "Missing second source for #{slug}" if data["second_lab"] && !data["references"]&.any?
    urls = [data.fetch("source")] + data.fetch("references", []).map { |ref| ref.fetch("url") }
    abort "Check sources for #{slug}" unless urls.uniq == urls && urls.all? { |url| url.start_with?("https://") }
  end
  [slug, data]
end
abort "Missing follow-up archive" unless read.call("frontier-drops/index.html").include?("/frontier-drops/updates/") &&
  read.call("frontier-drops/updates/index.html").include?("include release-event.html")
abort "Missing article histories" unless %w[_layouts/brief.html _drops/anthropic-crypto-notes.md].all? do |path|
  read.call(path).include?("include release-history.html")
end
{ "openai-math" => "2026-10-06", "vp-vs-vnp" => "2026-11-23", "anthropic-sqisign" => "2026-12-21" }.each do |slug, date|
  abort "Check release date for #{slug}" unless drops.fetch(slug).fetch("date").to_s == date
end
abort "Check public announcement title" unless %w[Subexponential SQIsign MIKE].all? { |name| drops["anthropic-sqisign"]["title"].include?(name) }
abort "Check interactive example" unless read.call("_drops/vp-vs-vnp.md").include?("include vp-example.html") &&
  layout.include?("/assets/js/vp-example.js") && read.call("_includes/vp-example.html").include?('id="vp-squares"')
abort "Check automata example" unless drops.fetch("openai-math")["automata_example"] &&
  read.call("_drops/openai-math.md").include?("include automata-example.html") &&
  layout.include?("/assets/js/automata-example.js") && read.call("_includes/automata-example.html").include?('role="status"')
%w[brief drop].each do |template|
  abort "Missing archive navigation" unless read.call("_layouts/#{template}.html").include?("include release-pager.html")
end

# The interactive directory additionally includes the guide. Its topic labels
# come from the December catalog, while file counts come from the Git tree.
catalog = JSON.parse(read.call("assets/data/frontier-catalog.json"))
entries = catalog.fetch("notes")
ids = entries.map { |entry| entry.fetch("id") }
abort "The browser indexes the directory by folder number" unless ids == (0..222).to_a
abort "Check source for the automata article" unless entries[166]["folder"] == "000166-sakoda-sipser-one-way-liveness" &&
  entries[166]["summary"] == by_id[166].fetch("summary")
area_ids = catalog.fetch("areas").map { |a| a.fetch("id") }
abort "Check the 21 research areas" unless area_ids.size == 21 && entries.map { |e| e.fetch("area") }.uniq.sort == area_ids.sort
abort "Check the 227 tags" unless entries.flat_map { |e| e.fetch("tags") }.uniq.size == 227
abort "Check Key Exchange label" unless catalog.fetch("areas").any? { |a| a["id"] == "exchange" && a["short"] == "Key Exchange" }
groups = YAML.safe_load(read.call("_data/crypto_note_groups.yml"))
routes = groups.flat_map { |group| group.fetch("notes") }
flags = routes.map { |route| route.fetch("id") }
complete_routes = routes.all? do |route|
  %w[label assumes constructs].all? { |k| !route.fetch(k).strip.empty? }
end
abort "Missing map labels, assumptions or constructions" unless complete_routes
abort "Unexpected group sizes in the public-key map" unless groups.map { |g| g["notes"].length } == [4, 7, 6, 5, 3, 4]
abort "Missing public-key map link" unless read.call("_includes/crypto-explorer.html").include?("public-key-map/")
pke = entries.select { |entry| entry["kind"] == "construction" && entry["tags"].include?("pke") }
abort "Public-key groups differ from catalog" unless flags.size == 29 && flags.sort == pke.map { |e| e["id"] }
abort "Missing public-key summaries" unless pke.all? { |e| e.fetch("summary") == by_id.fetch(e["id"]).fetch("summary") } && pke.map { |e| e.fetch("summary") }.uniq.size == 29
abort "Check featured note" unless flags.first == 18 && entries[18]["folder"] == "000018-pke-from-three-xors" && entries[18]["entries"] == 22
entries.drop(1).each do |entry|
  original = by_id.fetch(entry["id"])
  %w[paths pdf svg lean].each do |field|
    abort "File counts differ for #{entry['id']}" unless entry.fetch(field) == original.fetch(field == "paths" ? "files" : field)
  end
end
abort "Check the paper flags" unless entries.count { |e| e.fetch("flags").include?("paper") } == 208
abort "Check PDF inventory" unless notes.map { |note| note.fetch("pdf") }.tally == { 0 => 12, 1 => 209, 3 => 1 } &&
  by_id[6]["pdf"] == 3
abort "Check the Lean inventory" unless entries.sum { |e| e.fetch("entries").to_i } == 3_060
evidence = entries.map { |e| e.fetch("proof") }.tally
abort "Evidence categories differ from article" unless evidence == {
  "manifest" => 204, "checker-notes" => 11, "replay-reported" => 6, "none" => 1, "library" => 1
}

children = catalog.fetch("details")
abort "Missing or duplicate child" unless children.size == 201 && children.map { |c| c.fetch("id") }.uniq.size == 201
abort "Unknown parent entry" unless children.all? { |c| ids.include?(c.fetch("parent")) }
docs = children.select { |c| c.fetch("kind") == "document" }
abort "Check the standards catalog" unless docs.size == 88 && docs.all? { |d| d.fetch("parent") == 14 }

edges = catalog.fetch("edges")
abort "Missing or duplicate relationship" unless edges.size == 653 && edges.uniq.size == edges.size
pairs = edges.map { |e| e.fetch_values("source", "target") }
abort "Check link endpoints" unless pairs.uniq.size == 428 && pairs.all? { |a, b| ids.include?(a) && ids.include?(b) && a != b }
route_edges = edges.select { |e| flags.include?(e["source"]) && flags.include?(e["target"]) }
abort "Unexpected public-key map links" unless route_edges.map { |e| e.fetch("type") }.tally == {
  "bibliography" => 55, "readme-link" => 28, "lean-needs" => 24,
  "reading-order" => 6, "uses-result" => 1, "variant-of" => 1
}
route_pairs = route_edges.map { |e| e.fetch_values("source", "target") }
abort "Check public-key map edges" unless route_pairs.uniq.size == 64 && route_pairs.map(&:sort).uniq.size == 48
abort "Check notes with no recorded links" unless (flags - route_pairs.flatten).sort == [67, 71, 89, 129, 132]
trails = catalog.fetch("trails")
steps = trails.flat_map { |t| t.fetch("members").each_cons(2).to_a }
reading = edges.select { |e| e.fetch("type") == "reading-order" }.map { |e| e.fetch_values("source", "target") }
abort "Check the reading paths" unless trails.size == 16 && steps.size == 75 && steps.sort == reading.sort
abort "Check the cube example" unless pairs.count([214, 218]) == 1 && pairs.count([218, 214]) == 3
models = edges.select { |e| e["source"] == 7 && e["type"] == "uses-model" }
abort "Check model references" unless models.map { |e| e["target"] }.sort == [14, 15]

essays = YAML.safe_load(read.call("_data/crypto_readings.yml"))
essay_ids = essays.map { |e| e.fetch("id") }
abort "Duplicate readings" unless essay_ids.uniq == essay_ids
abort "Check the four opening picks" unless essay_ids.take(4) == [18, 192, 14, 15] &&
  essays.take(4).all? { |e| !e.fetch("reason").empty? }
reader_ids = essay_ids | flags
essays.each do |essay|
  id = essay.fetch("id")
  abort "Check note #{id} source" unless entries.fetch(id).fetch("folder") == essay.fetch("folder")
  abort "Missing reference for #{id}" if essay.fetch("reference").empty?
  if by_id.fetch(id).fetch("pdf").positive?
    abort "Check paper for #{id}" unless essay.fetch("paper").end_with?(".pdf") && essay.fetch("page").positive?
  else
    abort "Check report for #{id}" unless essay.fetch("document").start_with?("SOUNDNESS.md#")
  end
  abort "Check note #{id} recommendations" unless (essay.fetch("related") - (reader_ids - [id])).empty?
end
reader = read.call("_includes/crypto-reader.html")
abort "Missing or stale reading" unless reader.scan(/{% when (\d+) %}/).flatten.map(&:to_i).sort == essay_ids.sort
article = read.call("_drops/anthropic-crypto-notes.md")
links = (reader + article + read.call("_includes/crypto-explorer.html")).scan(/#read-(\d+)/).flatten.map(&:to_i)
abort "Broken note links" unless (links - reader_ids).empty?
abort "Check Note 215 qualifier" unless entries.fetch(215).fetch("summary").include?("odd m")
abort "Check singular byline" unless essays.first.fetch("reason").include?("Note 018 caught my attention")
abort "Forum must precede the picks" unless article.index('id="pqc-forum"') < article.index('include crypto-highlights.html')
abort "Missing catalog skip destination" unless read.call("_includes/crypto-explorer.html").include?('href="#more-notes"') &&
  article.match?(/id="more-notes"[^>]*tabindex="-1"/)
abort "Check review tally" unless article.scan(/<li><strong>(\d+)<\/strong>/).flatten == %w[1 5 2]
abort "Missing preliminary review disclosure" unless article.include?("preliminary analysis") && article.include?("212 PDFs")
copy = [article, reader, read.call("_data/crypto_readings.yml"), read.call("_includes/crypto-explorer.html")].join("\n")
abort "Check provisional wording" if copy.match?(/\b(breakthrough|remarkable|most (surprising|urgent|interesting))\b/i)

puts "Frontier Drops audit passed (#{drops.size} releases, #{entries.size} entries, #{area_ids.size} areas, #{edges.size} links)."
