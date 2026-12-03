/* ===========================================================
   VIDCI: the only file you edit to add or change downloads.

   cat:   footage | green | overlay | transition
   link:  Mega FILE link (Right-click file in Mega > Get link). Looks like https://mega.nz/file/ID#KEY
          The site turns it into an in-page preview automatically.
   src:   (optional) direct video URL if you host files yourself (e.g. Cloudflare R2).
          With src the file plays and downloads fully inside the site, no Mega page.
   img:   (optional) thumbnail image, e.g. "thumbs/space.jpg"
   res, fmt, dur, size: shown on the card and in the preview.
   featured:true  puts the item on the home page.
   These 8 entries are samples. Replace them with your files.
   =========================================================== */
const SITE = {
  email: "",   /* e.g. "hello@vidci.com" shows a Contact link */
  social: [    /* fill in a url to show it in the footer */
    { n: "YouTube",   u: "" },
    { n: "TikTok",    u: "" },
    { n: "Instagram", u: "" },
    { n: "Discord",   u: "" }
  ]
};
const ITEMS = [
 { title:"Space background",      cat:"footage",    res:"4K",    fmt:"MP4", dur:"0:12", size:"220 MB", link:"https://mega.nz/file/REPLACE#KEY", featured:true },
 { title:"City night traffic",    cat:"footage",    res:"4K",    fmt:"MP4", dur:"0:20", size:"310 MB", link:"https://mega.nz/file/REPLACE#KEY", featured:true },
 { title:"Dancer on green screen",cat:"green",      res:"1080p", fmt:"MP4", dur:"0:08", size:"60 MB",  link:"https://mega.nz/file/REPLACE#KEY", featured:true },
 { title:"Subscribe button",      cat:"green",      res:"1080p", fmt:"MP4", dur:"0:05", size:"18 MB",  link:"https://mega.nz/file/REPLACE#KEY" },
 { title:"Glitch pack",           cat:"overlay",    res:"1080p", fmt:"MOV", dur:"0:10", size:"45 MB",  link:"https://mega.nz/file/REPLACE#KEY", featured:true },
 { title:"Rain overlay",          cat:"overlay",    res:"4K",    fmt:"MP4", dur:"0:15", size:"180 MB", link:"https://mega.nz/file/REPLACE#KEY" },
 { title:"Light streak transition",cat:"transition",res:"1080p", fmt:"MP4", dur:"0:03", size:"30 MB",  link:"https://mega.nz/file/REPLACE#KEY" },
 { title:"Film burn transition",  cat:"transition", res:"1080p", fmt:"MP4", dur:"0:02", size:"24 MB",  link:"https://mega.nz/file/REPLACE#KEY" }
];
