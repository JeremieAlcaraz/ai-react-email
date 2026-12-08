# ai-react-email

A soft, pastel newsletter template built with [React Email](https://react.email) and Tailwind CSS, with a live preview that switches between desktop and mobile.

![Preview of the Soft Note newsletter](docs/preview.jpg)

I prototyped it with Gemini in Google AI Studio, then kept it as a starting point for calm, "soft productivity" emails: a hero block, three feature columns, a quote and a footer.

## What's inside

- `components/EmailTemplate.tsx`: the email itself, made only of `@react-email/components` (`Html`, `Section`, `Row`, `Column`, `Button`…) and a Tailwind theme with pastel colors.
- `App.tsx`: the preview shell, with a desktop/mobile toggle and an error boundary that shows rendering errors instead of a blank page.
- `types.ts`: props for the template (`previewText`, `features`), so the content can be swapped without touching the layout.

## Run it

```bash
npm install
npm run dev
```

Then open <http://localhost:3000>. No API key is needed.

## Use the template in your own emails

Copy `components/EmailTemplate.tsx` into a React Email project and pass your own content:

```tsx
<SoftNewsletter
  previewText="A gentle note to start the week"
  features={[{ icon: "✨", title: "Ideas", description: "…", linkText: "Read", linkUrl: "https://…" }]}
/>
```

Render it to HTML with `render()` from `@react-email/render`. The default copy is in French; change it in the component.

## Status

A prototype. The "Export HTML" button in the preview is not wired yet.

## License

[MIT](LICENSE)
