import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/**
 * Sanitize HTML string by stripping dangerous tags and attributes.
 * Allows safe formatting tags used in demo message bodies.
 */
export function sanitizeHtml(html: string): string {
  const ALLOWED_TAGS = new Set([
    'p', 'br', 'b', 'i', 'em', 'strong', 'a', 'ul', 'ol', 'li',
    'span', 'div', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'blockquote',
    'code', 'pre', 'hr', 'table', 'thead', 'tbody', 'tr', 'td', 'th',
  ])
  const ALLOWED_ATTRS = new Set(['href', 'target', 'rel', 'class'])

  return html
    // Remove script/style/iframe tags and their content
    .replace(/<(script|style|iframe|object|embed|form|input|textarea|button)[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|style|iframe|object|embed|form|input|textarea|button)[^>]*\/?>/gi, '')
    // Remove event handler attributes (on*)
    .replace(/\s+on\w+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    // Remove javascript: URLs
    .replace(/href\s*=\s*(?:"javascript:[^"]*"|'javascript:[^']*')/gi, '')
    // Strip disallowed tags but keep content
    .replace(/<\/?([a-z][a-z0-9]*)\b[^>]*>/gi, (match, tag) => {
      if (ALLOWED_TAGS.has(tag.toLowerCase())) {
        // For allowed tags, strip disallowed attributes
        return match.replace(/\s+([a-z-]+)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, (attrMatch, attrName) => {
          return ALLOWED_ATTRS.has(attrName.toLowerCase()) ? attrMatch : ''
        })
      }
      return ''
    })
}
