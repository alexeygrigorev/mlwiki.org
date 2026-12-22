#!/usr/bin/env python3
"""
Script to generate category hub pages for Jekyll site.
This creates one hub page per category defined in _data/categories.yml,
grouping the existing article tags into browsable categories. It works
like generate_tag_pages.py: the generated pages are not committed, the
build (GitHub Actions) runs this script before Jekyll.

Tags used by articles but missing from _data/categories.yml are collected
into a "More Topics" hub so no tagged article is left without a hub.
"""

import yaml
from pathlib import Path

CATEGORIES_FILE = Path("_data/categories.yml")
FALLBACK_SLUG = "more-topics"
FALLBACK_TITLE = "More Topics"
FALLBACK_DESCRIPTION = "Topics that do not belong to a larger category yet."


def extract_tags_from_files():
    """Extract all unique tags from markdown files"""
    tags = set()

    # Look for markdown files in index.php directory
    index_php_dir = Path("index.php")
    if not index_php_dir.exists():
        print("index.php directory not found")
        return tags

    for md_file in index_php_dir.glob("*.md"):
        try:
            with open(md_file, 'r', encoding='utf-8') as f:
                content = f.read()

            # Extract frontmatter
            if content.startswith('---'):
                parts = content.split('---', 2)
                if len(parts) >= 2:
                    frontmatter = yaml.safe_load(parts[1])
                    if frontmatter and 'tags' in frontmatter:
                        file_tags = frontmatter['tags']
                        if isinstance(file_tags, list):
                            tags.update(file_tags)
                        elif isinstance(file_tags, str):
                            tags.add(file_tags)
        except Exception as e:
            print(f"Error processing {md_file}: {e}")

    return sorted(tags)


def load_categories():
    """Load the category definitions from _data/categories.yml"""
    with open(CATEGORIES_FILE, 'r', encoding='utf-8') as f:
        return yaml.safe_load(f)


def create_category_page(slug, title, description, tags):
    """Create a category hub page for the given category"""
    category_dir = Path("category")
    category_dir.mkdir(exist_ok=True)

    category_file = category_dir / f"{slug}.md"

    frontmatter = {
        'layout': 'category',
        'title': title,
        'description': description,
        'category': slug,
        'category_tags': tags,
        'permalink': f"/category/{slug}.html",
    }

    content = "---\n" + yaml.safe_dump(frontmatter, sort_keys=False) + "---\n"

    with open(category_file, 'w', encoding='utf-8') as f:
        f.write(content)

    print(f"Created category page: {category_file} ({len(tags)} tags)")


def main():
    print("Loading categories...")
    categories = load_categories()
    print(f"Found {len(categories)} categories")

    print("Extracting tags from markdown files...")
    used_tags = set(extract_tags_from_files())
    print(f"Found {len(used_tags)} unique tags in articles")

    mapped_tags = set()
    for category in categories.values():
        mapped_tags.update(category.get('tags') or [])

    unmapped_tags = sorted(used_tags - mapped_tags)
    if unmapped_tags:
        print(f"WARNING: {len(unmapped_tags)} tags are not in any category: "
              + ", ".join(unmapped_tags))
        print(f"They will be collected into the '{FALLBACK_SLUG}' hub. "
              f"Add them to {CATEGORIES_FILE} to place them properly.")

    print("Creating category pages...")
    for slug, category in categories.items():
        # Only keep tags that are actually used by at least one article
        tags = [t for t in (category.get('tags') or []) if t in used_tags]
        if not tags:
            print(f"Skipping category '{slug}': none of its tags are used")
            continue
        create_category_page(slug, category['title'],
                             category.get('description', ''), tags)

    if unmapped_tags:
        create_category_page(FALLBACK_SLUG, FALLBACK_TITLE,
                             FALLBACK_DESCRIPTION, unmapped_tags)

    print("Done!")


if __name__ == "__main__":
    main()
