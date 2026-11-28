export const TERMINAL_LINES = [
	'> start portfolio v0.1.0',
	'> loading projects ...',
	'> drafting about ...',
	'> mounting gallery ...', 
	'> welcome to my obsession.',
];

export const ABOUT = [
    `I'm **Dylan**, also known as memocrime. I'm an **immersive digital artist/developer** based between Berlin & London pushing human interaction with technology
    with art by utilising code, sound and interactive visuals.`,
    `I specialise in TouchDesigner and bring together many different tools and software to create large-scale **live performances, interactive
    installations and immersive worlds.**`,
    `Through translation of the natural world around us and the endless possibilities of the computational world, my projects are able to **live, breathe 
    and evolve.** Real-time software and solutions create, maintain and allow users to interface with these environments. `,
    `I've been enjoying sharing my **tools, projects and experiments online** alongside researching, studying and discovering new techniques and
    software. I also co-curate a **new media arts meetup in London.**`,
]

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';

// arrays

const images = (slug, count) =>
    Array.from({ length: count }, (_, i) => `/assets/images/${slug}/${i + 1}.webp`);

const galleryImages = (count) =>
    Array.from({ length: count }, (_, i) => `/assets/images/gallery/${i + 1}.webp`);


export const GALLERY = galleryImages(3);



// project texts

const TEXTS = {
    'project-1': [
        {
            heading: 'Initial Integration', 
            textLeft:
            `Immersive experiences tend to require expensive, large equipment, but MediaPipe solves this with its
            flexible workflow for seamless skeleton data, pose tracking and facial and object recognition
            **with just a webcam.** This makes it extremely useful for creating immersive experiences in TouchDesigner.`,
        },

        {
            heading: 'Implementation In Older Projects', 
            textLeft:
            `I wanted to take the MediaPipe data and "pipe" the data coming in from the webcam into my older visualizations.
            For this **I developed a plugin which normalizes the data and overlays a 3D overlay onto it** to show the users
            and viewers what is happening. I tested it on some older projects, and it&apos;s very versatile, but I had to fix
            some file size problems with the external MediaPipe plugin.`,
        },

        {
            heading: 'Dithering Shader Plugin', 
            textLeft:
            `Inspired by various indie video games that use dithering shaders, I made my own plugin made of some of my
            first GLSL shaders and imported code from Shadertoy. It can be interfaced with MediaPipe, which
            switches between them by gesturing, and play around with the shaders parameters.`,
        },
    ],

    'project-2': [
        {
            heading: 'Testing & Configuration', 
            textLeft:
            `Depth sensors have been the standard for immersive experiences, specifically the Kinect series.
            This meant I **had** to get my own and configure it for some projects, plugins and experiments,
            but more specifically something I've been searching for a while . . . **DEPTH POINT CLOUDS.**`,
        },

        {
            heading: 'Depth Point Clouds', 
            textLeft:
            `One of the main reasons I went down this career road was the point cloud-based House Of Cards music video
            by Radiohead. It caught my eye in college, and it became all I could think about.
            I created lots of these projects, ranging from **particles emanating** off of the point cloud
            to existing point cloud manipulation through **displacement** and **audio reactivity.**`,
        },

        {
            heading: '3D Fluid Interfacing', 
            textLeft:
            `I liked how this technique looked, but I wanted further interactivity. I figured that because it is all
            rendered in 3D, **I could plug in my fluid dynamics so that the skeleton data can interact with it**
            in the real-time 3D space. It produced a pretty satisfying result, and only with a **£50 sensor.**`
        },

    ],

    'project-3': [
        {
            heading: 'Custom Particle Systems', 
            textLeft:
            `I wanted to make a few flexible particle systems with a few essential features in mind: **visuals,
            audio reactivity, blob tracking and usage of NVIDIA Flex Solver**. Having a few different options is
            perfect for making alterations when a client would like a system similar to it.`
        },

        {
            heading: 'Image Based Particles', 
            textLeft:
            `I tried CPU particles, but it was too taxing on the computer when expanding the system, so I
            resorted to using an image-based system that utilizes the GPU instead. I used various math formulas and
            image effects to mess with the point clouds so they were constrained. This led to some beautiful
            weaving of the particles, and it being pretty performance optimized.`
        },

        {
            heading: 'Flex Solver Integration', 
            textLeft:
            `As this particle system is used for simulations, it allows for **true-to-life particle physics** with all
            of the parameters adjustable. This was pretty incredible since the movement is so fluid and realistic
            that when combined with **audio reactivity** or **interfacing** options. It makes for some beautiful systems
            that don't feel too dissimilar from our reality.`
        },

    ],

    'project-4': [
        {
            heading: '360 Projection Mapping', 
            textLeft:
            `Man, this project was so fun. I got to mess around with a bunch of projectors that outputted a
            **15000x2000 pixel image** completely covering the walls of Number 90 Bar in Hackney. The sheer
            amount of pixels and space my particles had to cover caused some performance issues, which I had to
            resolve on the fly.`,
        },
        
        {
            heading: 'Adding Live Audio Reactivity', 
            textLeft:
            `We had a DJ playing some tunes, so I thought I&apos;d get his **audio signal and wire it into the visuals**.
            It turned out really well, and the particles pushed and swirled to the beat. It was surprisingly immersive and
            made you really sink into the sonic world that the DJ was creating.`,
        },

        {
            heading: 'Tweaking The Particles', 
            textLeft:
            `The particles were created using some **math formulas** to make them spin and a **custom UI** to
            tweak them. I also later on introduced a bokeh, which gave a really nice depth of field effect courtesy of
            _shandor.`,
        },

    ],

    'project-5': [
        {
            heading: 'Audience Interaction', 
            textLeft:
            `A few mates of mine were organising an event at a local pub, and I developed some visuals and interactive
            experiences for them. Too many events and VJs **overlook the audiences ability to get involved**
            , so I set up a screen and projectors for the people at the event to mess around with some audioreactive
            visuals.`,
        },
        {
            heading: 'Particle System', 
            textLeft:
            `I optimised my particle systems with the new TouchDesigner update. Particles connected with each other and{' '}
            **pounded to the beat of the music**, which I then overlaid with some OpenCV algorithmic data. It generated this
            **reactive, electric-looking system** which was the backdrop for my friends
              incredible sets for most of the night.`,
        },

        {
            heading: 'VJ Setup', 
            textLeft:
            `My MIDI controller was hooked up to TouchDesigner with all of the buttons and knobs controlling different
            parts of the system I coded. It was hella nice too since everyone could try out the controller and mess
            with the visuals.`,
        },
    ],

    'project-6': [
        {
            heading: 'Image Instancing', 
            textLeft:
            `This was a unique setup in a pretty small legendary local pub, so I wanted to bring something cool to it.
            I used some **custom image instancing** files combined with tonnes of visual effects and my VJ setup to control 
            the parameters.`
        },

        {
            heading: '3D Scanning the Audience', 
            textLeft:
            `To further build upon the foundations of audience interactivity, I built a **3D environment using a depth sensor**
            for the audience to dance in. I also added audioreactivity and overlaid some of my image-instancing art on
            top of it.`
        },

    ],

    'project-7': [
        {
            textLeft:
            `I partnered with Redesign and a local sound system to put on an event in this 
            **massive retired skatepark/warehouse**, which was a sandbox of random stuff to mess with and implement.`,
        },

        {
            textLeft:
            `The warehouse had so many light systems and laser systems that I integrated with projection mapping
            **high up on the warehouse walls**.`,

            textRight:
            `There were fog machines which worked well with the laser visuals that
            were crawling and spinning on the opposite walls. All audioreactive, of course. I also added an interactive
            camera program which people seemed to like.`,
         },


    ],

    'project-8': [
        {
            heading: 'Church 3D Scanning', 
            textLeft:
            `I got an opportunity to work with a company that runs meetups for some of the **top hackers in the UK**
              , so I created some systems to run in between the talks that were taking place.
              I used **infrared depth sensors** to scan the audience and church into this virtual space that they could
              interact with while waiting in between talks.`,

            textRight:
            `I created a component which takes an image as an input and **converts it to text depending on the
              brightness**. You can really substitute any images into this, but I wanted the raw data since, yknow,
              it's a hackers conference.`,
        },

        {
            heading: '', 
            textLeft:
            `The sensors I used could get **depth information from the audience**, so I made it so you could step
            from reality (the original camera image) into the cloud of points and move them around.`,
        },

    ],

    'project-9': [
        {
            heading: 'Pixellated LED Screen', 
            textLeft:
            `The plan for the meetup was to utilise this **256x256 little LED screen** from Dereal Studio 
            and find a creative way to combine it with the LiDAR sensors. I wanted to utilise the **pixellated
            dithering effect** from the screen, so I used velocity-based particles to drive the interaction.`,

            textRight: `After jumping through a few hurdles to do the screen lidar & OSC calibration, we managed to make
            these particles and the interaction smooth. We also had a **CRT screen wall** that looked beautiful
            with an incredible control system in TouchDesigner to align it.`,
        },
       ],

    'project-10': [
        {
            heading: '',
            textLeft:
            `In an impromptu meeting with some people that run a large arts space in south Berlin, they asked me to utilise their projectors and space for an installation. Since all of the walls were being occupied by talented artists that needed space to hang stuff, **I decided to place my installation on the ceiling.**`,

            textRight:
            `Although it was hard to set up with the crew, it created this **3D perspective effect** and people came to take pictures and mess around with it. The system itself was a mix of blobtracking algorithms, computer vision, audioreactive strobing and custom image filters that were applied to a camera facing the people.`
        }
    ],

    'project-11': [
        {
            heading: '', 
            textLeft:
            `Illuseum, a illusion museum in Berlin, has this 360 projection mapped room and for a meetup, one of their creators prompted me to make some kind of **ocean-related system.**`, 
            textRight:
            `I used a **custom boids system** in TouchDesigner POPs that allowed each fish mesh to live dynamically within this natural system and swim in shoals. Although there were some hurdles since it was dark, I also added in **hand tracking,** wherein you could move around the particles, change the filter and change the colour.`
        },
    ],

    'project-12': [
        {
            heading: '', 
            textLeft:
            `After meeting with Oran Ray, a live Jungle DNB drummer, when he came to London for the Tokio Station event, we collaborated on some audioreactive visuals. He let me go in any direction I wanted, so I created some particle systems, **real-time PBR rendering scenes,** and audioreactive VJ effects.`,

            textRight:
            `Since there was such a wide variety of **incredible singers, rappers and instrumentalists using violas, trumpets, saxophones, guitars and more,** I figured it would be great to test my audio-reactive engine with their sounds. The audioreactivity was a bit strange with the kick and high viola notes at some points, but I managed to sort it out during the set and it was an incredible night!`
        },
    ],

    'project-13': [
        {
            heading: '', 
            textLeft:
            `My friends and I, after a while of being irked at the fact that the London new media scene didn't have enough events, decided to found and create **New Media London.** Throughout 2026 me, Dea and Chau connected with many artists, venues, developers and casual creators to connect the community and bring it events and workshops.`,

            textRight:
            `We continue to do regular **TouchDesigner meetups, livescoring and livecoding events, and workshops** and plan to go further with a yearly large meetup and partnering with audiovisual artists, conferences and festivals.`
        },
    ],

    'project-14': [
        {
            heading: '', 
            textLeft:
            `Reflected Radio is a collective that brings Berlin's DJ and visual arts scene together for these
            big audiovisual events and they asked me to take part! In the beginning I mainly helped manage their
            **huge 2688x1152 LED screen** and show visual artists how to make the most of it. They then asked me to
            do a performance and make it 3D, audioreactive and **utilise the DMX lighting** so I got to work.`,

            textRight:
            `I created a **VJ control system** that controlled particle, DMX lighting over Ethernet, audio reactivity
            and visual effects. The particles were contained within the screen, leading to an immersive experience
            where the audience felt as though there was an **actual 3D particle system behind the DJs.** After lots of
            bug fixing with colour space issues, framerates being out of sync and DMX connection issues, I finally
            managed to get it done and the night was amazing. Parts of the system I also gave to the other VJs and
            helped them with their patches.`
        },
    ],

    'project-15': [
        {
            heading: '', 
            textLeft:
            `Some friends of mine at Indigaura were curating an event in north-east London combining rave culture
            and visual arts and wondered if I could help out with the setup and create an installation for it. 
            I helped set up 3 installations that my mate Max Burstyn made and I made my own system combining particles, 
            **PBR materials, PS5 controller input and radial particle forces.**`,

            textRight:
            `His installations included a brain-scanning EEG-based
            system, a MediaPipe-based interactive music system and a real-time stable diffusion-based system. It was 
            amazing to see all of the ravers have fun with the interactive artworks and how **intriguing** these installations
            can be when used in this dynamic.`
        },
    ],

    'project-16': [
        {
            heading: '', 
            textLeft:
            `I got a chance to create an installation in an audiovisual show featuring two of my favourite
            audiovisual artists, **KLSR and SakrMusic.** The event was curated by **Indigaura** and they gave me an
            incredible ultra-short throw projector and creative control.`,

            textRight:
            `Due to time limits I took my other
            particle project and revamped it improving the controls, adding in more functionality and optimising
            it so it could run on the 4k projector.`
        },
    ],

    'project-17': [
        {
            heading: 'Hacker Meetup', 
            textLeft:
            `Beacon is the biggest yearly meetup for some of the **best white-hat hackers and companies** and they
            asked me again to make an installation alongside helping with maintaining the technical aspects of
            the event. They came to me with ideas of **QR code interaction** and the cliche "hacker" aesthetic.`,
            textRight:
            `I created a Python-based photobooth system using **state machines, extensions and scripts** running on
            the web so that people could leave with a keepsake of the event. After lots of work and fixing Python
            venv conflicts with TouchDesigner, it went really well, and lots of people took pictures home with them.
            The presentations went smoothly too, with the occasional lopsided projector issue that I sorted out.`
        },
    ],
};

const texts = (slug, count) => (TEXTS[slug] ?? []).slice(0, count);

export const PROJECTS = [
    // older projects
    {slug: 'project-1', title: "MediaPipe Projects", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-1', 3), text: texts('project-1', 3), },
    {slug: 'project-2', title: "Kinect Projects", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-2', 3), text: texts('project-2', 3), },
    {slug: 'project-3', title: "Nexus Based Particles", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-3', 4), text: texts('project-3', 3), },
    {slug: 'project-4', title: "TouchDesigner Summer Event", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-4', 1), text: texts('project-4', 3), },
    {slug: 'project-5', title: "Snowdrop Event", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-5', 1), text: texts('project-5', 3), },
    {slug: 'project-6', title: "Landsdown Arms Takeover", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-6', 2), text: texts('project-6', 3), },
    {slug: 'project-7', title: "The Lodge", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-7', 1), text: texts('project-7', 3), },
    {slug: 'project-8', title: "Beacon 2025", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-8', 3), text: texts('project-8', 3), },

    // newer projects
    {slug: 'project-9', title: "Dereal Studio Meetup", year: '2026', tags: ['TouchDesigner', 'LiDAR'], images: images('project-9', 1), text: texts('project-9', 3), },
    {slug: 'project-10', title: "Mammoth Installation", year: '2026', tags: ['TouchDesigner'], images: images('project-10', 2), text: texts('project-10', 3), },
    {slug: 'project-11', title: "Illuseum: Living Systems", year: '2026', tags: ['TouchDesigner'], images: images('project-11', 1), text: texts('project-11', 3), },
    {slug: 'project-12', title: "Tokio Station Event", year: '2026', tags: ['TouchDesigner'], images: images('project-12', 2), text: texts('project-12', 3), },
    {slug: 'project-13', title: "New Media London Founding/Events", year: '2026', tags: ['TouchDesigner'], images: images('project-13', 2), text: texts('project-13', 3), },
    {slug: 'project-14', title: "Reflected Radio", year: '2026', tags: ['TouchDesigner', 'Lighting'], images: images('project-14', 2), text: texts('project-14', 3), },
    {slug: 'project-15', title: "Indigaura Installation", year: '2026', tags: ['TouchDesigner'], images: images('project-15', 1), text: texts('project-15', 3), },
    {slug: 'project-16', title: "KLSR & SakrMusic Installation", year: '2026', tags: ['TouchDesigner'], images: images('project-16', 1), text: texts('project-16', 3), },
    {slug: 'project-17', title: "Beacon 2026", year: '2026', tags: ['TouchDesigner'], images: images('project-17', 2), text: texts('project-17', 3), },
];

