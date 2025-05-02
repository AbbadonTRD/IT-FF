
export interface BlogPostContent {
  type: "paragraph" | "heading" | "list" | "quote";
  text: string;
  items?: string[];
  author?: string;
}

export interface BlogPost {
  title: string;
  date: string;
  readTime: string;
  author: string;
  category: string;
  imageSrc: string;
  content: BlogPostContent[];
  relatedPosts: string[];
}

export type BlogPosts = Record<string, BlogPost>;

export const getBlogPostById = (id: string): BlogPost | undefined => {
  const blogPosts: BlogPosts = {
    "tentacular-urutz": {
      title: "PA Rental & Live Sets on Tentacular Urutz Party, Italy",
      date: "April 8, 2023",
      readTime: "6 min read",
      author: "Technical Crew",
      category: "Sound",
      imageSrc: "/lovable-uploads/8dced82a-6a2c-48ee-a060-463c28764183.png",
      content: [
        {
          type: "paragraph",
          text: "Our team recently had the pleasure of providing sound reinforcement services for the Tentacular Urutz Party, an underground psychedelic trance event held in Italy. This project showcased our custom-built horn-loaded sound system, specifically designed for electronic music events that demand exceptional low-frequency performance and crystal-clear highs."
        },
        {
          type: "heading",
          text: "The Sound System Setup"
        },
        {
          type: "paragraph",
          text: "For this event, we deployed our signature horn-loaded sound system featuring custom-designed speaker cabinets. The main stack included:"
        },
        {
          type: "list",
          text: "Main Stack Components:",
          items: [
            "4 x Horn-loaded mid-high cabinets with compression drivers",
            "2 x Horn-loaded low-mid cabinets",
            "4 x Folded horn subwoofers for extreme low-frequency response",
            "Professional-grade amplification with digital signal processing",
            "Complete DJ and live performer audio interface setup"
          ]
        },
        {
          type: "paragraph",
          text: "The horn-loaded design offers several advantages for psychedelic trance events, including greater efficiency, better directivity control, and reduced power requirements compared to conventional speaker designs. This results in cleaner sound at high volumes with minimal distortion."
        },
        {
          type: "heading",
          text: "Technical Challenges and Solutions"
        },
        {
          type: "paragraph",
          text: "The venue presented several acoustic challenges, including a relatively low ceiling height and parallel reflective surfaces. Our team addressed these issues by:"
        },
        {
          type: "list",
          text: "Solutions Implemented:",
          items: [
            "Carefully positioning the speakers to minimize unwanted reflections",
            "Implementing precise time alignment between all components",
            "Applying targeted equalization to compensate for room modes",
            "Using strategic acoustic treatment at critical reflection points"
          ]
        },
        {
          type: "paragraph",
          text: "The end result was a sound system that delivered exceptional clarity and impact, with the characteristic psychedelic trance sound that combines punchy, articulate bass with detailed highs that don't fatigue the ears even during long sessions."
        },
        {
          type: "heading",
          text: "Live Performance Support"
        },
        {
          type: "paragraph",
          text: "Beyond providing the sound system, our team also supported several live acts during the event. This included setting up monitoring solutions for performers, managing complex audio routing for hybrid DJ/live setups, and ensuring seamless transitions between acts."
        },
        {
          type: "paragraph",
          text: "The visual aesthetic of the sound system, featuring the distinctive artwork visible in the image, complemented the event's visual design and contributed to the immersive atmosphere that made the Tentacular Urutz Party a standout success."
        },
        {
          type: "heading",
          text: "Client Feedback"
        },
        {
          type: "quote",
          text: "The sound quality at our event exceeded our expectations. The system had incredible presence and depth while maintaining perfect clarity. Even at high volume levels, the sound remained comfortable and engaging. Many attendees commented specifically on the audio quality, which is rare and speaks to the exceptional work done by the technical team.",
          author: "Event Organizer, Tentacular Urutz"
        },
        {
          type: "paragraph",
          text: "We're proud to have contributed to the success of this event and look forward to supporting more underground electronic music events across Europe. If you're planning a similar event and require a sound system that goes beyond conventional rental options, contact us to discuss how we can help create an unforgettable sonic experience for your audience."
        }
      ],
      relatedPosts: ["1", "4", "6"]
    },
    "1": { 
      title: "How to Choose the Right Sound System for Your Event",
      date: "January 15, 2023",
      readTime: "5 min read",
      author: "Technical Crew",
      category: "Sound",
      imageSrc: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&q=80",
      content: [],
      relatedPosts: []
    },
    "4": { 
      title: "Setting Up the Perfect Festival Sound",
      date: "April 5, 2023",
      readTime: "8 min read",
      author: "Alex Thompson",
      category: "Sound",
      imageSrc: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80",
      content: [],
      relatedPosts: []
    },
    "6": { 
      title: "The Technical Rider: What Event Organizers Need to Know",
      date: "June 30, 2023",
      readTime: "9 min read",
      author: "Michael Stevens",
      category: "Technical",
      imageSrc: "https://images.unsplash.com/photo-1608749333098-a1783ca4b4bf?auto=format&fit=crop&q=80",
      content: [],
      relatedPosts: []
    }
  };
  
  return blogPosts[id as keyof typeof blogPosts];
};
