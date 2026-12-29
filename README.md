# Setup guide

Static site (HTML, CSS, JavaScript). No build step. Deploy by dragging this folder (or the .zip) to Vercel, Netlify or Cloudflare Pages.

## Everything you configure lives in `config.js`
| Setting | What it does |
|---|---|
| `formEndpoint` | Formspree URL. All forms and bookings arrive in your Formspree inbox. In Formspree > Integrations you can forward them to Gmail, Slack, HubSpot, Google Sheets or Zapier (CRM). |
| `whatsapp` | Number in international format, digits only. Powers the floating WhatsApp button and every WhatsApp link. |
| `calendly` | Optional. Paste a Calendly link to replace the built-in scheduler with your real Calendly calendar. |
| `hours`, `daysOff`, `duration` | Time slots offered by the built-in scheduler. |
| `payLinks` | Paste a payment link per plan or product (Flutterwave Payment Links, Stripe, PayPal.me). Empty = the button opens the booking or sends the order by email and WhatsApp. |

## Built-in booking
The scheduler collects the visitor's choice and details, sends them to your inbox through Formspree, and gives the visitor an .ics calendar file. It does not block double bookings by itself: use `calendly` if you need live availability.

## Before sending to a client
Replace placeholder names, prices, testimonials and the portrait illustrations (`data-av` elements) with real content. Contact details in the footer are fictional.

## Images
All photos are in `img/`. Replace a file with another image of the same name to change it. For link previews, set `og:image` in `index.html` to the full URL of `img/og.jpg` once your domain is live (for example https://your-site.com/img/og.jpg).
