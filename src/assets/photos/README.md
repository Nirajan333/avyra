# Photos

Drop a photo in this folder and it appears on the site. No code to edit.

**The file name decides where it goes.** Use `.jpg`, `.jpeg`, `.png`, `.webp` or `.avif`.
To change a photo later, replace the file and keep the name.

| File name                       | Where it shows               | Best shape        | Good search phrase            |
| ------------------------------- | ---------------------------- | ----------------- | ----------------------------- |
| `hero`                          | Front page, top right        | Portrait, 4:5     | minimal beauty soft light     |
| `skincare`                      | Collection tile and page     | Portrait, 4:5     | skincare glow                 |
| `makeup`                        | Collection tile and page     | Portrait, 4:5     | makeup soft colour            |
| `on-the-go`                     | Collection tile and page     | Portrait, 4:5     | makeup brushes travel         |
| `hair-and-appearance`           | Collection tile and page     | Portrait, 4:5     | smooth shiny hair             |
| `about`                         | About page                   | Portrait, 4:5     | morning routine bathroom light|
| `work-good-light-anywhere`      | Work: first project          | Landscape, 16:10  | getting ready window light    |
| `work-barrier-season`           | Work: second project         | Landscape, 16:10  | winter skincare cozy          |
| `work-backstage-edit`           | Work: third project          | Landscape, 16:10  | backstage makeup              |

A slot with no photo shows a soft abstract placeholder, so you can add them one at a time.

## Tips

- Any shape works: photos are cropped to fit, from the centre. Keep the subject near the middle.
- Aim for about 1600 px on the long side and under 400 KB. Compress at squoosh.app if larger.
- Update the `alt` text in `src/content/photos.ts` to describe the new photo.
- Use photos you have the right to use. Free sites such as Unsplash and Pexels allow free use
  under their licences, but read each licence. Photos found on Pinterest usually belong to
  whoever uploaded them, so check where they came from before using them.
- To use a hosted image instead of a file, paste its URL into `hostedPhotos` in
  `src/content/photos.ts`.
