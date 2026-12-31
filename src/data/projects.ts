// Auto-generated file. Do not edit directly.
// Compiled from content/projects/*.md by scripts/compile-projects.mjs

export interface ProjectLink {
  label: string;
  href: string;
}

export type SkyColours = { night: string; day: string };

export interface Project {
  slug: string;
  title: string;
  order: number;
  featured: boolean;
  short: string;
  summary: string;
  date: string;
  status: string;
  stack: string;
  image: string;
  imageLight: string;
  alt: string;
  sky: SkyColours | null;
  links: ProjectLink[];
}

export const projects: Project[] = [
  {
    "slug": "themis",
    "title": "Themis",
    "order": 1,
    "featured": true,
    "short": "Small models that decide",
    "summary": "Small open-weight models that answer typed questions about text and images, with a probability for every option.",
    "date": "Oct 2026",
    "status": "v1.0.0",
    "stack": "PyTorch / Qwen3.5 / LoRA",
    "image": "/images/projects/themis-headline-night.webp",
    "imageLight": "/images/projects/themis-headline-day.webp",
    "alt": "Themis’s website: “Small models. Clear decisions.”",
    "sky": {
      "night": "data:image/webp;base64,UklGRiYAAABXRUJQVlA4IBoAAAAwAQCdASoMAAQAAMASJaQAA3AA/v7uqgAAAA==",
      "day": "data:image/webp;base64,UklGRioAAABXRUJQVlA4IB4AAABwAQCdASoMAAQAAMASJZwCdAFAAAD+/trNbvXZAAA="
    },
    "links": [
      {
        "label": "Try it live",
        "href": "https://themis.lothnic.dev/#playground"
      },
      {
        "label": "Website",
        "href": "https://themis.lothnic.dev"
      },
      {
        "label": "2B weights",
        "href": "https://huggingface.co/lothnic/themis-vl-2b"
      },
      {
        "label": "0.8B weights",
        "href": "https://huggingface.co/lothnic/themis-0.8b"
      }
    ]
  },
  {
    "slug": "density",
    "title": "Density",
    "order": 2,
    "featured": true,
    "short": "A darkroom for photos",
    "summary": "A desktop darkroom that develops your photos on simulated film, one silver crystal at a time.",
    "date": "Dec 2026",
    "status": "v0.3.0, early release",
    "stack": "C++ / Vulkan / Godot",
    "image": "/images/projects/density-room.webp",
    "imageLight": "",
    "alt": "Density’s darkroom: a print of a red umbrella on the line, next to a strip of film that is still developing",
    "sky": {
      "night": "data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAADQAQCdASoMAAQAAMASJZwCdAEO/gOOAAD+//44O6BJFLMvSLRHQriCD9bDQIbvVL13zDrsHRauP4PrOAA=",
      "day": "data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADQAQCdASoMAAQAAMASJYwCdAEO/Gf/IAD+//4fdiC1lDaMXWDeURJmePUzWl9jsTP0f43d7ujlN/G7mP+4AA=="
    },
    "links": [
      {
        "label": "Try it in the browser",
        "href": "https://density.lothnic.dev"
      },
      {
        "label": "Download",
        "href": "https://density.lothnic.dev/#download"
      },
      {
        "label": "Code",
        "href": "https://github.com/Lothnic/Density"
      }
    ]
  },
  {
    "slug": "drishya",
    "title": "Drishya",
    "order": 3,
    "featured": true,
    "short": "Reads textbooks aloud",
    "summary": "Reads textbook pages and lectures aloud in Indian languages, pictures and formulas included, for blind and low-vision students.",
    "date": "Dec 2026",
    "status": "Live, free, no account",
    "stack": "Python / Sarvam AI / Themis",
    "image": "/images/projects/drishya-water-cycle-night.webp",
    "imageLight": "/images/projects/drishya-water-cycle-day.webp",
    "alt": "Drishya’s website, with a Hindi diagram of the water cycle ready to be read aloud",
    "sky": {
      "night": "data:image/webp;base64,UklGRioAAABXRUJQVlA4IB4AAAAwAQCdASoMAAQAAMASJaQAA3AA/v7tF3/jm6lbAAA=",
      "day": "data:image/webp;base64,UklGRi4AAABXRUJQVlA4ICIAAABwAQCdASoMAAQAAMASJZQCdAGIQAD+/tEvfOG5uveYZAAA"
    },
    "links": [
      {
        "label": "Open Drishya",
        "href": "https://drishya.lothnic.dev"
      },
      {
        "label": "Watch the demo",
        "href": "https://drishya.lothnic.dev/demos.html"
      },
      {
        "label": "Code",
        "href": "https://github.com/ysinghc/sarvam-hackathon"
      }
    ]
  },
  {
    "slug": "falco",
    "title": "Falco",
    "order": 4,
    "featured": true,
    "short": "Voice typing for Linux",
    "summary": "Local voice dictation for Linux. Hold a key, speak, and the text is typed where your cursor is.",
    "date": "Nov 2026",
    "status": "v0.3.0, in development",
    "stack": "Python / Rust",
    "image": "/images/projects/falco-key.webp",
    "imageLight": "/images/projects/falco-key-light.webp",
    "alt": "A technical drawing of Falco’s dictation key, marked “hold to talk”",
    "sky": {
      "night": "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAADQAQCdASoMAAQAAMASJZgCdLoB+AADsAD+/fzL+Yf/6gz4mzxNnySP/izkYjsvAAA=",
      "day": "data:image/webp;base64,UklGRioAAABXRUJQVlA4IB4AAABwAQCdASoMAAQAAMASJaQCdAFAAAD+/tgdUXfkAAA="
    },
    "links": [
      {
        "label": "Website",
        "href": "https://falco.lothnic.dev"
      },
      {
        "label": "Download",
        "href": "https://github.com/Lothnic/falco/releases/tag/v0.3.0"
      },
      {
        "label": "Code",
        "href": "https://github.com/Lothnic/falco"
      }
    ]
  },
  {
    "slug": "callisto",
    "title": "Callisto",
    "order": 5,
    "featured": true,
    "short": "A browser for your agent",
    "summary": "Gives the AI agent you already use a real browser it can read and act in, through a local MCP server.",
    "date": "Jul 2026",
    "status": "v0.4.5, experimental",
    "stack": "TypeScript / Rust / MCP",
    "image": "/images/projects/callisto-runtime.webp",
    "imageLight": "",
    "alt": "Callisto’s website: “A browser runtime for your agent”",
    "sky": {
      "night": "data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAADQAQCdASoMAAQAAMASJaACdLoB+AADsAD+7U3f/hTXwpr4U1/wpr/3wJ94E+8Cf7bAAA==",
      "day": "data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAAAQAgCdASoMAAQAAMASJaACdLoB+AH6AAPIAP7pIh/9Cfig6Mf89o//KexxX0f+UCAAAA=="
    },
    "links": [
      {
        "label": "Website",
        "href": "https://callisto.lothnic.dev"
      },
      {
        "label": "Firefox add-on",
        "href": "https://addons.mozilla.org/en-US/firefox/addon/callisto/"
      },
      {
        "label": "Code",
        "href": "https://github.com/Lothnic/Callisto"
      }
    ]
  },
  {
    "slug": "wayfinder",
    "title": "Wayfinder",
    "order": 6,
    "featured": true,
    "short": "A map for your goals",
    "summary": "A map for your goals. Work backward from the future you want and see which step is ready now.",
    "date": "Oct 2026",
    "status": "Live, free, no account",
    "stack": "Plain HTML, CSS and JavaScript",
    "image": "/images/projects/wayfinder-map-dark.webp",
    "imageLight": "/images/projects/wayfinder-map.webp",
    "alt": "An example map in Wayfinder, from “This is where I am” to a one-year goal",
    "sky": {
      "night": "data:image/webp;base64,UklGRjwAAABXRUJQVlA4IDAAAADwAQCdASoMAAQAAMASJYwCdAERH7IILwAA/v+qsu6yGrVP9XfY/56oP69UtcboAAA=",
      "day": "data:image/webp;base64,UklGRjAAAABXRUJQVlA4ICQAAADQAQCdASoMAAQAAMASJaQCdAERH6RwAAD+//4duYleJ5cwAAA="
    },
    "links": [
      {
        "label": "Open Wayfinder",
        "href": "https://wayfinder.lothnic.dev"
      },
      {
        "label": "Code",
        "href": "https://github.com/Lothnic/wayfinder"
      }
    ]
  },
  {
    "slug": "iplprophet",
    "title": "IPLProphet",
    "order": 7,
    "featured": false,
    "short": "",
    "summary": "Predicts the winner of an IPL match from the teams, the venue and the toss.",
    "date": "Apr 2025",
    "status": "Live",
    "stack": "Python / XGBoost / Flask",
    "image": "/images/projects/iplprophet-teams.webp",
    "imageLight": "",
    "alt": "IPLProphet’s form for picking two teams and a venue",
    "sky": {
      "night": "data:image/webp;base64,UklGRkwAAABXRUJQVlA4IEAAAACwAgCdASoMAAQAAMASJagCdLoB+AH4AAM5fUhSagAA/v7WJLHDEIotGwPO5P/vJks1WHW/Qa/+0DARPHP7GQAA",
      "day": "data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAACQAgCdASoMAAQAAMASJagCdLoB+AH6gAK/2w6jiAD+rYkfqr0oW9ZoNp5//WCGPEhLYvCf/nEX/5Jj2f+9s/Df/XgAAA=="
    },
    "links": [
      {
        "label": "Make a prediction",
        "href": "https://ipl.lothnic.dev"
      },
      {
        "label": "Code",
        "href": "https://github.com/Lothnic/iplprophet"
      }
    ]
  },
  {
    "slug": "precedent",
    "title": "PrecedentAI",
    "order": 8,
    "featured": false,
    "short": "",
    "summary": "Ask about Indian Supreme Court decisions in English or Hindi, and check each answer against the cited passages.",
    "date": "Oct 2026",
    "status": "Beta, search currently offline",
    "stack": "",
    "image": "/images/projects/precedent-headline.webp",
    "imageLight": "",
    "alt": "PrecedentAI’s website: “A clearer way to read Indian law.”",
    "sky": {
      "night": "data:image/webp;base64,UklGRiYAAABXRUJQVlA4IBoAAAAwAQCdASoMAAQAAMASJaQAA3AA/v6wZAAAAA==",
      "day": "data:image/webp;base64,UklGRiwAAABXRUJQVlA4ICAAAABwAQCdASoMAAQAAMASJZwCdAF1AAD+/tEqpeWoJyAAAA=="
    },
    "links": [
      {
        "label": "Open PrecedentAI",
        "href": "https://precedent.lothnic.dev"
      }
    ]
  },
  {
    "slug": "vllmini",
    "title": "vLLMini",
    "order": 9,
    "featured": false,
    "short": "",
    "summary": "A small LLM inference engine written from scratch in PyTorch, for Llama, Qwen and Mistral models.",
    "date": "Apr 2026",
    "status": "Learning project",
    "stack": "Python / PyTorch / CUDA",
    "image": "",
    "imageLight": "",
    "alt": "",
    "sky": null,
    "links": [
      {
        "label": "Read the post",
        "href": "/blog/vllmini_architecture"
      },
      {
        "label": "Code",
        "href": "https://github.com/Lothnic/vllmini"
      }
    ]
  },
  {
    "slug": "vectoralign",
    "title": "VectorAlign",
    "order": 10,
    "featured": false,
    "short": "",
    "summary": "Finds matching words between two languages using multilingual embeddings, with no training.",
    "date": "Jan 2026",
    "status": "On PyPI",
    "stack": "Python / PyTorch / NLP",
    "image": "",
    "imageLight": "",
    "alt": "",
    "sky": null,
    "links": [
      {
        "label": "Read the post",
        "href": "/blog/lost-in-alignment"
      },
      {
        "label": "PyPI",
        "href": "https://pypi.org/project/vectoralign/"
      },
      {
        "label": "Code",
        "href": "https://github.com/Lothnic/VectorAlign"
      }
    ]
  },
  {
    "slug": "conflux",
    "title": "Conflux",
    "order": 11,
    "featured": false,
    "short": "",
    "summary": "Turns scattered public complaints about a city into mapped, prioritised proposals for fixing things.",
    "date": "May 2026",
    "status": "Prototype",
    "stack": "FastAPI / Next.js / ML",
    "image": "",
    "imageLight": "",
    "alt": "",
    "sky": null,
    "links": [
      {
        "label": "Code",
        "href": "https://github.com/Lothnic/conflux"
      }
    ]
  },
  {
    "slug": "lingo",
    "title": "LINGO",
    "order": 12,
    "featured": false,
    "short": "",
    "summary": "A Kangri-Hindi translation model you can install in Argos Translate, trained from scratch on 26,779 sentence pairs.",
    "date": "Nov 2025",
    "status": "Finished",
    "stack": "PyTorch / OpenNMT / Modal",
    "image": "",
    "imageLight": "",
    "alt": "",
    "sky": null,
    "links": [
      {
        "label": "Code",
        "href": "https://github.com/Lothnic/LINGO"
      }
    ]
  },
  {
    "slug": "deltavision",
    "title": "DeltaVision",
    "order": 13,
    "featured": false,
    "short": "",
    "summary": "Compares two images of the same thing and shows what changed.",
    "date": "Oct 2025",
    "status": "Hackathon project",
    "stack": "Python / OpenCV / Streamlit",
    "image": "",
    "imageLight": "",
    "alt": "",
    "sky": null,
    "links": [
      {
        "label": "Code",
        "href": "https://github.com/Lothnic/DeltaVision"
      }
    ]
  },
  {
    "slug": "floatchat",
    "title": "FloatChat",
    "order": 14,
    "featured": false,
    "short": "",
    "summary": "Ask questions about ocean data in plain language instead of writing SQL.",
    "date": "Sep 2025",
    "status": "Prototype",
    "stack": "LangChain / FastAPI / RAG",
    "image": "",
    "imageLight": "",
    "alt": "",
    "sky": null,
    "links": []
  }
];
