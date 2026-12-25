# People Story Collective website, phase 3

Restructured to the client's outline (Website for People Story Collective.docx). Open `index.html`. No build step: upload the folder to any web host.

| Page | From the outline |
|---|---|
| `index.html` | Hero, Who we are, Films from the field, In the press, What we make, Rasakam, Follow our work |
| `work.html` | Films, linked to YouTube |
| `services.html` | What we make |
| `press.html` | In the press |
| `rasakam.html` | Meaning, quote, what every journey offers, The Rasakam Collection (three strands, coming soon) |
| `space.html` | Rasakam: Space, coming soon. Opens from the Rasakam menu |
| `blog.html` | Articles and travel essays |
| `enquire.html` | Enquiry form with a drop-down of services, email and phone numbers |

`assets/css/site.css` and `assets/js/site.js` are shared. Each page adds its own file of the same name.

## Before launch

1. Press: fill in the two placeholder entries in `index.html` and `press.html`.
2. Films: confirm the one-line summaries in `index.html` and `work.html`.
3. Blog: move the full articles across, then link each card. `data-slug` holds each article's address on the current site.
4. Forms: connect the enquiry form (`assets/js/enquire.js`) and the notify form (`assets/js/site.js`). Both open the visitor's email app for now.
5. Add a privacy policy before collecting email addresses.
