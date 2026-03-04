import { describe, it, expect } from "vitest"
import { cn, sanitizeHtml } from "../utils"

describe("cn", () => {
  it("should merge class names", () => {
    expect(cn("foo", "bar")).toBe("foo bar")
  })

  it("should handle conditional classes", () => {
    expect(cn("foo", false && "bar", "baz")).toBe("foo baz")
  })

  it("should merge conflicting tailwind classes", () => {
    expect(cn("p-4", "p-2")).toBe("p-2")
  })

  it("should handle empty inputs", () => {
    expect(cn()).toBe("")
  })
})

describe("sanitizeHtml", () => {
  it("should allow safe HTML tags", () => {
    const input = "<p>Hello <strong>world</strong></p>"
    expect(sanitizeHtml(input)).toBe(input)
  })

  it("should allow br tags", () => {
    const input = "Line 1<br/>Line 2"
    expect(sanitizeHtml(input)).toBe(input)
  })

  it("should allow links with href", () => {
    const input = '<a href="https://example.com">Link</a>'
    expect(sanitizeHtml(input)).toBe(input)
  })

  it("should strip script tags and their content", () => {
    const input = '<p>Hello</p><script>alert("xss")</script>'
    const result = sanitizeHtml(input)
    expect(result).not.toContain("<script")
    expect(result).not.toContain("alert")
    expect(result).toContain("<p>Hello</p>")
  })

  it("should strip style tags and their content", () => {
    const input = "<p>Hello</p><style>body { display: none }</style>"
    const result = sanitizeHtml(input)
    expect(result).not.toContain("<style")
    expect(result).not.toContain("display: none")
  })

  it("should strip iframe tags", () => {
    const input = '<iframe src="https://evil.com"></iframe>'
    const result = sanitizeHtml(input)
    expect(result).not.toContain("<iframe")
  })

  it("should strip form tags and their content", () => {
    const input = '<form action="/steal"><input type="text" /></form>'
    const result = sanitizeHtml(input)
    expect(result).not.toContain("<form")
    expect(result).not.toContain("<input")
  })

  it("should remove event handler attributes", () => {
    const input = '<p onclick="alert(1)">Click me</p>'
    const result = sanitizeHtml(input)
    expect(result).not.toContain("onclick")
    expect(result).toContain("<p>Click me</p>")
  })

  it("should remove onload attributes", () => {
    const input = '<div onload="alert(1)">Content</div>'
    const result = sanitizeHtml(input)
    expect(result).not.toContain("onload")
  })

  it("should remove onerror attributes", () => {
    const input = '<div onerror="alert(1)">Content</div>'
    const result = sanitizeHtml(input)
    expect(result).not.toContain("onerror")
  })

  it("should remove javascript: URLs", () => {
    const input = '<a href="javascript:alert(1)">Click</a>'
    const result = sanitizeHtml(input)
    expect(result).not.toContain("javascript:")
  })

  it("should preserve allowed attributes on allowed tags", () => {
    const input = '<a href="https://example.com" target="_blank" rel="noopener">Link</a>'
    expect(sanitizeHtml(input)).toBe(input)
  })

  it("should strip disallowed attributes from allowed tags", () => {
    const input = '<p style="color:red" id="test">Hello</p>'
    const result = sanitizeHtml(input)
    expect(result).not.toContain("style=")
    expect(result).not.toContain("id=")
    expect(result).toContain("<p")
    expect(result).toContain("Hello</p>")
  })

  it("should strip object and embed tags", () => {
    const input = '<object data="evil.swf"></object><embed src="evil.swf" />'
    const result = sanitizeHtml(input)
    expect(result).not.toContain("<object")
    expect(result).not.toContain("<embed")
  })

  it("should handle empty string", () => {
    expect(sanitizeHtml("")).toBe("")
  })

  it("should handle plain text without HTML", () => {
    const input = "Just some plain text"
    expect(sanitizeHtml(input)).toBe(input)
  })

  it("should allow list elements", () => {
    const input = "<ul><li>Item 1</li><li>Item 2</li></ul>"
    expect(sanitizeHtml(input)).toBe(input)
  })

  it("should allow heading elements", () => {
    const input = "<h1>Title</h1><h2>Subtitle</h2>"
    expect(sanitizeHtml(input)).toBe(input)
  })

  it("should allow table elements", () => {
    const input = "<table><thead><tr><th>Header</th></tr></thead><tbody><tr><td>Cell</td></tr></tbody></table>"
    expect(sanitizeHtml(input)).toBe(input)
  })

  it("should strip textarea and button tags", () => {
    const input = '<textarea>hack</textarea><button onclick="steal()">Click</button>'
    const result = sanitizeHtml(input)
    expect(result).not.toContain("<textarea")
    expect(result).not.toContain("<button")
  })
})
