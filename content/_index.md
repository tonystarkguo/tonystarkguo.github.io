---
title: ''
type: landing

sections:
  - block: dev-hero
    id: hero
    content:
      username: me
      greeting: "Hi, I'm"
      show_status: true
      show_scroll_indicator: true
      cta_buttons:
        - text: View My Posts
          url: /posts/
          icon: arrow-down
        - text: About Me
          url: /about/
          icon: user
    design:
      style: centered
      avatar_shape: circle
      animations: true
      background:
        color:
          light: "#fafafa"
          dark: "#0a0a0f"
      spacing:
        padding: ["6rem", "0", "4rem", "0"]

  - block: collection
    id: posts
    content:
      title: Latest Posts
      count: 6
      filters:
        folders:
          - posts
      sort_by: "Date"
      sort_ascending: false
    design:
      view: article-grid
      columns: 2
---
