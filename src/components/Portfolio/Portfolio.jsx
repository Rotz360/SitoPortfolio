import React, { useCallback, useEffect, useRef, useState } from 'react';
import './Portfolio.css';
import { unlockNdaPayload } from '../../utils/ndaCrypto';

// Import images
import leilaImg from '../../assets/portfolio/Leila.jpg';
import weaponsCustomizationImg from '../../assets/portfolio/weapons_customization.png';
import cosiComodoImg from '../../assets/portfolio/cosiComodo.jpg';
import dragonRigVideo from '../../assets/portfolio/Dragon_Rig.mp4';
import berserkerImg from '../../assets/portfolio/berserker.png';
import berserkerMainImg from '../../assets/portfolio/Berserker/main.jpg';
import berserker2 from '../../assets/portfolio/Berserker/2.jpg';
import berserker3 from '../../assets/portfolio/Berserker/3.jpg';
import berserker01 from '../../assets/portfolio/Berserker/andrea-rottini-01.jpg';
import berserker02 from '../../assets/portfolio/Berserker/andrea-rottini-02.jpg';
import berserker06 from '../../assets/portfolio/Berserker/andrea-rottini-06.jpg';

import aquariumImg from '../../assets/portfolio/aquarium.png';

import coverLandscapePatchImg from '../../assets/portfolio/Cover_LandscapePatch.png';

// Skyup LDR Images
import skyupFrame1 from '../../assets/portfolio/Skyup/FrameScena_01_PostComp.jpg';
import skyupFrame2 from '../../assets/portfolio/Skyup/FrameScena_02_PostComp.jpg';
import skyupFrame4 from '../../assets/portfolio/Skyup/FrameScena_04_PostComp.jpg';
import skyupFrame5 from '../../assets/portfolio/Skyup/FrameScena_05_PostComp.jpg';

import orangeRobotVideo from '../../assets/portfolio/Skyup/ORANGE_ROBOT_COMPARISON.mp4';
import ldrLogo from '../../assets/portfolio/Skyup/LDR_Logo.png';
import profilingImg from '../../assets/portfolio/profiling.png';
import vatDrivenImg from '../../assets/portfolio/vat_driven_animation.png';
import armorShaderImg from '../../assets/portfolio/armor_shader.png';
import levelDesignToolsImg from '../../assets/portfolio/level_design_tools.png';
import pcgCoverImg from '../../assets/portfolio/pcg_cover.png';
import pcgForestImg from '../../assets/portfolio/pcg_forest_generator.png';
import validatorsImg1 from '../../assets/portfolio/Validators/validators_1.png';
import houdiniToolsImg from '../../assets/portfolio/houdini_tools.png';
import shaderStudiesImg from '../../assets/portfolio/shader_studies.jpg';
import toolStudiesImg from '../../assets/portfolio/tool_studies.jpg';
import texelDensityImg from '../../assets/portfolio/texel_density_tool.png';
import profilingImg1 from '../../assets/portfolio/Profiling/img1.png';
import profilingImg2 from '../../assets/portfolio/Profiling/img2.png';
import profilingImg3 from '../../assets/portfolio/Profiling/img3.png';
import profilingImg4 from '../../assets/portfolio/Profiling/img4.png';
import profilingImg5 from '../../assets/portfolio/Profiling/img5.png';
import profilingImg6 from '../../assets/portfolio/Profiling/img6.png';
import profilingImg7 from '../../assets/portfolio/Profiling/img7.png';
import profilingImg8 from '../../assets/portfolio/Profiling/img8.png';
import profilingImg9 from '../../assets/portfolio/Profiling/img9.png';
import profilingImg10 from '../../assets/portfolio/Profiling/img10.png';
import profilingImg11 from '../../assets/portfolio/Profiling/img11.png';
import profilingImg12 from '../../assets/portfolio/Profiling/img12.png';
import profilingImg13 from '../../assets/portfolio/Profiling/img13.png';
import copsCover from '../../assets/portfolio/COPsTextureSplit/Cover.png';
import rootsVar8 from '../../assets/portfolio/RootToolHDA/variations (8).png';
import fakeLightingCover from '../../assets/portfolio/FakeLightingShader/Cover.png';
import fakeLightingImg1 from '../../assets/portfolio/FakeLightingShader/2024-10-05_17h05_26.png';
import fakeLightingImg2 from '../../assets/portfolio/FakeLightingShader/2024-10-05_17h06_27.png';
import fakeLightingImg3 from '../../assets/portfolio/FakeLightingShader/2026-12-15_21h34_35.png';
import pcgCablesCover from '../../assets/portfolio/PCGUltimateCables/Cover.png';
import pcgIvyCover from '../../assets/portfolio/PCGIvyScatter/Cover.png';
import pcgRoadCover1 from '../../assets/portfolio/PCGRoadTool/Cover1.png';
import pcgDynamicPropsCover from '../../assets/portfolio/PCGDynamicPropsPlacement/Cover.png';
import pcgSplineCover from '../../assets/portfolio/PCGSpline/Cover.png';
import pcgFarmlandsCover from '../../assets/portfolio/PCGFarmlands/Cover.png';
import vinesCover from '../../assets/portfolio/VinesToolHDA/Cover.png';
import stoneBridgeCover from '../../assets/portfolio/StoneBridgeHDA/Cover.png';
import stoneBridgeRef1 from '../../assets/portfolio/StoneBridgeHDA/Ref.JPG';
import stoneBridgeRef2 from '../../assets/portfolio/StoneBridgeHDA/Ref2.png';
import stoneBridgeHoudini1 from '../../assets/portfolio/StoneBridgeHDA/Houdini (1).png';
import stoneBridgeHoudini2 from '../../assets/portfolio/StoneBridgeHDA/Houdini (2).png';
import stoneBridgeHoudini3 from '../../assets/portfolio/StoneBridgeHDA/Houdini (3).png';
import stoneBridgeHoudini4 from '../../assets/portfolio/StoneBridgeHDA/Houdini (4).png';
import stoneBridgeImg1 from '../../assets/portfolio/StoneBridgeHDA/2026-12-24_16h26_27.png';
import stoneBridgeImg2 from '../../assets/portfolio/StoneBridgeHDA/2026-12-24_16h26_44.png';
import stoneBridgeImg3 from '../../assets/portfolio/StoneBridgeHDA/2026-12-24_16h47_10.png';

import ProjectOverlay from './ProjectOverlay';

const placeholderImg = "https://placehold.co/600x400/2a2a2a/FFF?text=Image+Not+Available";

const projects = [
    {
        id: 10,
        title: "Procedural Content Generation (PCG)",
        category: "Technical Art / Tools",
        image: pcgCoverImg,
        description: "Exploration of procedural content generation techniques in Unreal Engine 5.",
        technologies: ["Unreal Engine 5"],
        modules: [
            {
                id: "pcg1",
                title: "PCG Forest Tool",
                image: pcgForestImg,
                description: "PCG graph for spawning realistic forests with biome rules.",
                ndaId: "pcg-forest-tool"
            },
            {
                id: "pcg2",
                title: "PCG Spline Tool",
                image: pcgSplineCover,
                description: "Procedural placement of objects along a spline path.",
                ndaId: "pcg-spline-tool"
            },
            {
                id: "pcg3",
                title: "PCG Crops Tool",
                image: pcgFarmlandsCover,
                description: "System for efficient crop scattering.",
                ndaId: "pcg-crops-tool"
            },
            {
                id: "pcg5",
                title: "PCG Road Tool",
                image: pcgRoadCover1,
                description: "PCG based tool to build roads.",
                ndaId: "pcg-road-tool"
            },
            {
                id: "pcg6",
                title: "PCG River Tool",
                image: placeholderImg,
                description: "Procedural river generator with bank scattering and spline flow.",
                ndaId: "pcg-river-tool"
            },
            {
                id: "pcg7",
                title: "PCG Ivy Scatter Tool",
                image: pcgIvyCover,
                description: "Procedural tool for scattering ivy across surfaces.",
                ndaId: "pcg-ivy-scatter-tool"
            },
            {
                id: "pcg8",
                title: "PCG Dynamic Props Placement Tool",
                image: pcgDynamicPropsCover,
                description: "PCG tool for dynamic prop assembly placement with obstacle avoidance and surface snapping.",
                ndaId: "pcg-dynamic-props-placement-tool"
            },
            {
                id: "pcg9",
                title: "PCG Ultimate Cables Tool",
                image: pcgCablesCover,
                description: "Procedural cable and wire generator with sag and attachment points.",
                ndaId: "pcg-ultimate-cables-tool"
            }
        ]
    },
    {
        id: 11,
        title: "Shader Studies",
        category: "Technical Art / Shaders",
        image: shaderStudiesImg,
        description: "Collection of advanced shaders and material studies",
        technologies: ["Unreal Engine 5"],
        modules: [
            {
                id: "s1",
                title: "Landscape Material",
                image: placeholderImg,
                description: "Auto-material for terrain with blending and tessellation.",
                detailedContent: [{ heading: "Landscape Shader Breakdown", text: "Deep dive into layer blending and height-based mixing." }]
            },
            {
                id: "s2",
                title: "Foliage Shader",
                image: placeholderImg,
                description: "Advanced foliage rendering with wind interaction.",
                detailedContent: [{ heading: "Foliage Interaction", text: "Shader techniques for realistic wind movement and player interaction." }]
            },
            {
                id: "s3",
                title: "Water Shader",
                image: placeholderImg,
                description: "Stylized and realistic water shader studies.",
                detailedContent: [{ heading: "Water Simulation", text: "Depth fading, refraction, and surface wave normals." }]
            },
            {
                id: "s4",
                title: "Props Shader",
                image: placeholderImg,
                description: "Optimized multi-purpose material for environmental props.",
                detailedContent: [{ heading: "Props Shading", text: "Texture packing and customizable dirt parameters." }]
            },
            {
                id: "s6",
                title: "HLSL Lava Lamp Shader",
                image: placeholderImg,
                description: "Custom HLSL implementation of a lava lamp fluid simulation.",
                detailedContent: [{ heading: "HLSL Details", text: "Raymarching and SDFs used for the lava blobs." }]
            },
            {
                id: "s7",
                title: "Glass Shader",
                image: placeholderImg,
                description: "Refractive glass material with edge tinting and imperfections.",
                detailedContent: [{ heading: "Refraction Control", text: "IOR tweaks and roughness masking for realistic glass." }]
            },
            {
                id: "s8",
                title: "Cloth Shader",
                image: placeholderImg,
                description: "Realistic cloth material with fuzz and micro-detail maps.",
                detailedContent: [{ heading: "Cloth Shading", text: "Fuzz physics and woven thread detail texturing." }]
            },
            {
                id: "s9",
                title: "Character Shader",
                image: placeholderImg,
                description: "Advanced character material with skin subsurface scattering.",
                detailedContent: [{ heading: "Character Shading", text: "Details on SSS profile and micro-detail texturing." }]
            },
            {
                id: "s11",
                title: "Weapons Shader",
                image: placeholderImg,
                description: "Hard surface weapon material with customizable wear and tear.",
                detailedContent: [{ heading: "Weapon Shading", text: "Edge wear masks and dynamic dirt accumulation." }]
            },
            {
                id: "s12",
                title: "Armor Shader",
                image: armorShaderImg,
                videoUrl: "https://youtu.be/pjqaE83wSMg",
                description: "This shader study represents the idea of an invisible shield around the player.\nThis can be used as a passive ability or a temporary defense buff.\nTo achieve the pattern I created a simple hexagon tileable texture in Substance 3D Designer.\nThe main idea was to have a futuristic invisible shield around the player so I started creating a circle mask to partially hide the hexagons and use the texture itself as an animated alpha to create color variation during the time."
            },
            {
                id: "s13",
                title: "Fake Lighting Shader",
                image: fakeLightingCover,
                videoUrl: "https://youtu.be/uUUNInSl1Co",
                description: "Fake lighting shader for creating custom lighting sources.",
                gallery: [fakeLightingImg1, fakeLightingImg2, fakeLightingImg3]
            }
        ]
    },
    {
        id: 12,
        title: "Tool Studies",
        category: "Technical Art / Tools",
        image: toolStudiesImg,
        description: "Custom editor tools and pipeline automation scripts.",
        technologies: ["Unreal Engine 5"],
        modules: [
            {
                id: "ts2",
                title: "Level Design Tools",
                image: levelDesignToolsImg,
                description: "Level Design Toolset for Environment Blockout.",
                ndaId: "level-design-tools"
            },
            {
                id: "ts4",
                title: "Texel Density Checker Tool",
                image: texelDensityImg,
                description: "Editor Utility Widget to check if texel density is correct within multiple assets.",
                ndaId: "texel-density-tool"
            },
            {
                id: "ts5",
                title: "Validators",
                image: validatorsImg1,
                description: "Automated rulesets that check if the assets naming convention and texture resolution matches the project rules and standards.",
                ndaId: "validators"
            },
            {
                id: "ts6",
                title: "Landscape Patch Tools",
                image: coverLandscapePatchImg,
                description: "Editor tool for quickly modifying and patching landscape segments.",
                ndaId: "landscape-patch-tools"
            }
        ]
    },
    {
        id: 13,
        title: "Houdini Tools",
        category: "Technical Art / Procedural",
        image: houdiniToolsImg,
        description: "Procedural assets and tools created with SideFX Houdini.",
        technologies: ["Houdini", "Unreal Engine 5"],
        modules: [
            {
                id: "ht1",
                title: "Procedural Vines HDA",
                image: vinesCover,
                description: "Houdini Digital Asset for generating procedural vines on static meshes.",
                ndaId: "procedural-vines-hda"
            },
            {
                id: "ht2",
                title: "Procedural Stone Bridge HDA",
                image: stoneBridgeCover,
                videoUrl: "https://youtu.be/q1NTTDWCb7w",
                description: "HDA for generating a procedural stone bridge along a curve.",
                detailedContent: [
                    {
                        text: "The main reference for this bridge is a real bridge I found during a recent trip to China in the Guilin region.",
                        gallery: [stoneBridgeRef1, stoneBridgeRef2]
                    },
                    {
                        text: "To build this tool, I split the bridge into 3 main parts: the upper walkway, the stone walls, and the hole in the middle.\n\nTo build the walkway, I build the geometry from the main spline and orient the primitives based on the slope to set the orientation of the steps. Then, using noise, I move the mid part of the steps toward the center to simulate broken and collapsed stones.\n\nTo build the walls, I use a Lot Subdivision node on a surface generated from the space under the curve, then add various noise layers to give the bricks more variation.\n\nThe hole in the bridge is a simple boolean operation using a cylinder, and from that cylinder I reuse the side geometry by adding some loops, splitting it into individual pieces, and extruding them to achieve the bricks around the hole.",
                        gallery: [
                            stoneBridgeHoudini1,
                            stoneBridgeHoudini2,
                            stoneBridgeHoudini3,
                            stoneBridgeHoudini4
                        ]
                    },
                    {
                        text: "Then I procedurally generate the UVs for each different piece and create Unreal material IDs to apply different materials and textures to achieve a similar look to the main reference.",
                        gallery: [stoneBridgeImg1, stoneBridgeImg2, stoneBridgeImg3]
                    }
                ]
            },
            {
                id: "ht3",
                title: "COPs Texture Split",
                image: copsCover,
                description: "Houdini COPs setup to rework texture channels to adapt clouds to SoStylized Clouds System.",
                ndaId: "cops-texture-split"
            },
            {
                id: "ht4",
                title: "VAT Driven Animation",
                image: vatDrivenImg,
                description: "Houdini VAT-driven RBD destruction for a reverse-repair system",
                ndaId: "vat-driven-animation"
            },
            {
                id: "ht5",
                title: "Procedural Roots HDA",
                image: rootsVar8,
                description: "Creates procedural roots that follow object shapes and cavities.",
                ndaId: "procedural-roots-hda"
            }
        ]
    },
    {
        id: 3,
        title: "Weapons Customization System",
        category: "Technical Art",
        image: weaponsCustomizationImg,
        description: "Prototype of a Weapon Scalability System for weapons customization for MMO",
        ndaId: "weapons-customization"
    },
    {
        id: 14,
        title: "Profiling",
        category: "Technical Art / Optimization",
        image: profilingImg,
        description: "Profiling and Optimization of an Unreal Engine realtime scene. In collaboration with the Environment and Lighting Artist Andrea Zanchetta.",
        gallery: [
            profilingImg1,
            profilingImg2,
            profilingImg3,
            profilingImg4,
            profilingImg5,
            profilingImg6,
            profilingImg7,
            profilingImg8,
            profilingImg9,
            profilingImg10,
            profilingImg11,
            profilingImg12,
            profilingImg13
        ],
        technologies: ["Unreal Engine 5"]
    },
    {
        id: 15,
        title: "3D Generalist Works",
        category: "3D Generalist",
        image: berserkerImg,
        description: "Selected projects in 3D modeling, texturing, rigging, animation and VR.",
        technologies: ["Maya", "Zbrush", "Substance Painter", "Unity", "Vray"],
        modules: [
            {
                id: "pw1",
                title: "Love, Death & Robots",
                category: "Graduation Thesis",
                image: ldrLogo,
                videoUrl: "https://www.youtube.com/watch?v=4RnbBskHGXY",
                description: "Graduation thesis project inspired by the visual style of Love, Death & Robots.",
                detailedContent: [
                    {
                        heading: "LOVE, DEATH & ROBOTS THESIS TRIBUTE",
                        text: "This Short Movie is the result of the Final Masterclass Thesis of my 3D Course at Skyup Academy."
                    },
                    {
                        text: "The Movie is based on the Three Robots episode from the series Love, Death & Robots."
                    },
                    {
                        text: "We created a production environment dividing our class in roles to produce the most efficent workflow and pipeline possible to recreate the shots."
                    },
                    {
                        text: "My role was Lead Animator, so i had to animate the characters with other animators, coordinate them and try to match the robots movements as faithful as possible to the original episode."
                    },
                    {
                        text: "I fully animated the Orange Robot and helped animating the other ones. I also made the Orange and Triangle Robots Rigs and some minor 3D Models, Texturing and Lighting."
                    },
                    {
                        text: "I' m very happy with the final result and I want to thank all my classmates and friends for the work and dedication."
                    },
                    {
                        video: orangeRobotVideo
                    },
                    {
                        heading: "WORKFLOW",
                        text: "Since I was Lead Animator and the Second Rigger, I had to organize the other animators work, trying to understand the movements of the robots and searching more references as possible, from the original episodes and from mechanics videos to undestand how an automata will move."
                    },
                    {
                        text: "I had also to sync with the Lead Rigger to split between us the 3 rigs we had to do and we decided I had to make the Orange Robot and the Triangle Robot."
                    },
                    {
                        text: "When the rigs were finished, the animation team could start working and I helped animating almost all the robots and I fully animated by myself the Orange one."
                    },
                    {
                        text: "I'm very satisfied with the result and how my team worked."
                    }
                ],
                gallery: [
                    skyupFrame1,
                    skyupFrame2,
                    skyupFrame4,
                    skyupFrame5
                ],
                technologies: ["Maya", "Zbrush", "Substance Painter", "Vray"]
            },
            {
                id: "pw2",
                title: "Cosi Comodo Commercials",
                category: "Commercial",
                image: cosiComodoImg,
                description: "3D Modeling, Texturing, Rigging and Animation of a Stylized Dragon",
                videoUrl: "https://www.youtube.com/watch?v=GeFaYmulDzM",
                detailedContent: [
                    {
                        heading: "COSI COMODO COMMERCIAL",
                        text: "This was my first freelance work. The contact of the client was given to me by Mauro Baldissera, the Skyup Academy Director and Teacher."
                    },
                    {
                        text: "My job was to Model, Texture, Rig and Animate 2 shots of a Toon Dragon talking about a Home Delivery Supermarket App."
                    },
                    {
                        video: dragonRigVideo
                    },
                    {
                        heading: "WORKFLOW",
                        text: "Starting from a very basic concept, I sedigned the Toon Version of the Dragon, fully modeled in Zbrush."
                    },
                    {
                        text: "Once I got the approval from the Art Director, I started texturing in Substance Painter, with the same freedom I had for the 3D Model."
                    },
                    {
                        text: "Then I rigged it in a very basic way, because we decided that the Dragon would have stayed in the same place for the whole scenes and then I animated it syncing the dragon movements and lipsync with the audio of the scene."
                    },
                    {
                        text: "For the Lipsync and the tongue I created multiple Blend Shapes and animate the transitions between them."
                    },
                    {
                        video: "https://www.youtube.com/watch?v=DKJi8vA3_ZU"
                    },
                    {
                        heading: "LINKS",
                        links: [
                            { url: "https://differentglobal.com/comunicati-stampa/different-selex-cosicomodo/" },
                            { url: "https://unacom.it/cosicomodo-it-lecommerce-del-gruppo-selex-festeggia-sette-anni-con-different/" },
                            { url: "https://www.engage.it/campagne/cosicomodoit-l-ecommerce-del-gruppo-selex-festeggia-sette-anni-con-il-debutto-in-comunicazione.aspx" }
                        ]
                    }
                ],
                technologies: ["Maya", "Zbrush", "Substance Painter"]
            },
            {
                id: "pw3",
                title: "Berserker",
                category: "Character Art",
                image: berserkerImg,
                description: "High-fidelity 3D character model and look development.",
                detailedContent: [
                    {
                        image: berserkerMainImg
                    },
                    {
                        images: [berserker2, berserker3]
                    },
                    {
                        heading: "BERSERKER",
                        text: "This character is the result of a team work of 5 people done during the CG Masterclass at Skyup Academy."
                    },
                    {
                        text: "In this project my role was to Model and Texture some armor props like axes, belts, forearms, chainmail and some minor props."
                    },
                    {
                        text: "I also Rigged and Posed the model and made Shading and LookDev in Maya."
                    },
                    {
                        heading: "WORKFLOW",
                        text: "We started analyzing the concept trying to understand how to divide the tasks between group members and how many elements composed the character."
                    },
                    {
                        text: "We created then a wall of references and imagines a concept for a small environment."
                    },
                    {
                        text: "Then we started blocking out the models keeping the volumes and the basic shapes of the concept. And continued modeling the High Poly details and the Environment."
                    },
                    {
                        text: "Then we started photorealistic texturing in Substance Painter."
                    },
                    {
                        text: "At the end, we rigged and posed the character and using X-GEN we added the fur of the beard and the coat and started with some render tests."
                    }
                ],
                gallery: [
                    berserker01,
                    berserker02,
                    berserker06
                ],
                technologies: ["Maya", "Zbrush", "Substance Painter", "X-GEN", "Vray"]
            },
            {
                id: "pw4",
                title: "Aquarium VR",
                category: "Interactive / VR",
                image: aquariumImg,
                videoUrl: "https://www.youtube.com/watch?v=yVSJzF-MU0c",
                description: "Interactive Encyclopedia VR experience exploring aquatic life.",
                detailedContent: [
                    {
                        text: "VR project created for the Fine Arts Academy Thesis."
                    },
                    {
                        text: "AQUARIUM is a VR Interactive Encyclopedia application where you can Explore in VR a marine environment to discover scientific and biological informations from the living species swimming around."
                    },
                    {
                        text: "The main idea of this projects came to my mind because I wanted to create something that merged my two study paths, the Scientific one (from High School and the first Year of University) and the Artistic one where I got graduated."
                    },
                    {
                        text: "I wanted to create something useful for learing at school in a new, interactive and funny way... also because I got really bored from the books pictures and I could not ever imagine what was going on in the real world."
                    },
                    {
                        heading: "WORKFLOW",
                        text: "I started building the Environment in Unity, the software we mostly used in Academy, being very careful to not make it too dense because the of the VR target."
                    },
                    {
                        text: "I also had a lot of research about Marine Life and Underwater Environment to place the props in the most realistic way possible but also to place the fish in their natural habitat."
                    },
                    {
                        text: "Once I populated the environment I added the fish from a Unity Pack from Marketplace and added a path for every fish that would have followed during the playthrough. I also added fish flocking for smaller fish and coral related fish."
                    },
                    {
                        text: "Then I added the full movement control for VR and also a Raycast from the Right Hand in which players had to scan the fish (what will properly stop in place) to discover their informations with an interactive card that wll be stored later in a Fish Agenda."
                    },
                    {
                        text: "In the game at the end there are more than 20 fish to collect and a large map to explore to discover curiosities about the Marine Fauna."
                    }
                ],
                technologies: ["Unity", "C#", "VR"]
            },
            {
                id: "pw5",
                title: "Multimedia Design",
                category: "Visual Effects & Events",
                image: leilaImg,
                videoUrl: "https://www.youtube.com/watch?v=JwbahYdfbN0",
                description: "Includes major projects like 'Leila - The Land of Imagination' (Saudi National Day 2019) and 'Riyadh Season 2021' (Combat Field Design).",
                technologies: ["Unreal Engine 5"]
            }
        ]
    }
];

const resolveHistoryState = (overlayState) => {
    if (!overlayState) {
        return { project: null, module: null };
    }
    const project = projects.find((p) => p.id === overlayState.projectId) || null;
    const module =
        project && overlayState.moduleId && project.modules
            ? project.modules.find((m) => m.id === overlayState.moduleId) || null
            : null;
    return { project, module };
};

let handledReloadLightbox = false;

const Portfolio = () => {
    const [selectedProject, setSelectedProject] = useState(
        () => resolveHistoryState(window.history.state?.portfolioOverlay).project
    );
    const [activeModule, setActiveModule] = useState(
        () => resolveHistoryState(window.history.state?.portfolioOverlay).module
    );
    const [lightbox, setLightbox] = useState(null);
    const lightboxRef = useRef(null);
    const pendingContactScrollRef = useRef(false);
    const [unlockedNdaMap, setUnlockedNdaMap] = useState({});
    const [ndaSessionPassword, setNdaSessionPassword] = useState(() => {
        try {
            return sessionStorage.getItem('nda_session_pw') || '';
        } catch {
            return '';
        }
    });

    useEffect(() => {
        lightboxRef.current = lightbox;
    }, [lightbox]);

    // If the page was reloaded while a fullscreen lightbox was open, step back once to the underlying view
    useEffect(() => {
        if (!handledReloadLightbox && window.history.state?.portfolioOverlay?.lightbox) {
            handledReloadLightbox = true;
            window.history.back();
        }
    }, []);

    // Sync overlay / module / lightbox navigation with browser history (mouse back button & mobile swipe back)
    useEffect(() => {
        const handlePopState = (event) => {
            const overlayState = event.state?.portfolioOverlay;
            if (!overlayState) {
                setSelectedProject(null);
                setActiveModule(null);
                setLightbox(null);
                return;
            }

            if (overlayState.lightbox && !lightboxRef.current) {
                window.history.back();
                return;
            }

            const { project, module } = resolveHistoryState(overlayState);
            setSelectedProject(project);
            setActiveModule(module);
            if (!overlayState.lightbox) {
                setLightbox(null);
            }
        };

        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);

    useEffect(() => {
        if (!selectedProject && pendingContactScrollRef.current) {
            pendingContactScrollRef.current = false;
            requestAnimationFrame(() => {
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            });
        }
    }, [selectedProject]);

    const handleOpenProject = useCallback((project) => {
        window.history.pushState(
            {
                portfolioOverlay: {
                    projectId: project.id,
                    moduleId: null,
                    lightbox: false,
                    depth: 1
                }
            },
            ''
        );
        setSelectedProject(project);
        setActiveModule(null);
        setLightbox(null);
    }, []);

    const handleSelectModule = useCallback((module) => {
        if (module) {
            const current = window.history.state?.portfolioOverlay;
            const projectId = current?.projectId ?? selectedProject?.id;
            window.history.pushState(
                {
                    portfolioOverlay: {
                        projectId,
                        moduleId: module.id,
                        lightbox: false,
                        depth: 2
                    }
                },
                ''
            );
            setActiveModule(module);
            setLightbox(null);
            return;
        }

        const current = window.history.state?.portfolioOverlay;
        if (current?.moduleId && (current.depth || 0) >= 2) {
            window.history.back();
        } else {
            setActiveModule(null);
        }
    }, [selectedProject]);

    const handleOpenLightbox = useCallback((nextLightbox) => {
        const current = window.history.state?.portfolioOverlay;
        if (current && !current.lightbox) {
            window.history.pushState(
                {
                    portfolioOverlay: {
                        ...current,
                        lightbox: true,
                        depth: (current.depth || 1) + 1
                    }
                },
                ''
            );
        }
        setLightbox(nextLightbox);
    }, []);

    const handleCloseLightbox = useCallback(() => {
        if (window.history.state?.portfolioOverlay?.lightbox) {
            window.history.back();
        } else {
            setLightbox(null);
        }
    }, []);

    const handleCloseProject = useCallback((options) => {
        if (options?.scrollToContact) {
            pendingContactScrollRef.current = true;
        }
        const depth = window.history.state?.portfolioOverlay?.depth || 0;
        if (depth > 0) {
            window.history.go(-depth);
        } else {
            setSelectedProject(null);
            setActiveModule(null);
            setLightbox(null);
        }
    }, []);

    const handleUnlockNda = useCallback(async (ndaId, password) => {
        const decrypted = await unlockNdaPayload(ndaId, password);
        setUnlockedNdaMap((prev) => ({ ...prev, [ndaId]: decrypted }));
        setNdaSessionPassword(password);
        try {
            sessionStorage.setItem('nda_session_pw', password);
        } catch {
            // Ignore storage restrictions in private browsing
        }
        return decrypted;
    }, []);

    return (
        <section id="portfolio" className="portfolio-section">
            <div className="container">
                <h2 className="section-title">Featured Projects</h2>

                <div className="portfolio-grid">
                    {projects.map((project) => (
                        <div key={project.id} className="project-card" onClick={() => handleOpenProject(project)}>
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                                <div className="overlay">
                                    <button className="view-btn">View Details</button>
                                </div>
                            </div>
                            <div className="project-info">
                                <span className="project-category">{project.category}</span>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Overlay Component */}
            {selectedProject && (
                <ProjectOverlay
                    key={selectedProject.id}
                    project={selectedProject}
                    activeModule={activeModule}
                    onSelectModule={handleSelectModule}
                    lightbox={lightbox}
                    onOpenLightbox={handleOpenLightbox}
                    onUpdateLightbox={setLightbox}
                    onCloseLightbox={handleCloseLightbox}
                    onClose={handleCloseProject}
                    unlockedNdaMap={unlockedNdaMap}
                    ndaSessionPassword={ndaSessionPassword}
                    onUnlockNda={handleUnlockNda}
                />
            )}
        </section>
    );
};

export default Portfolio;
