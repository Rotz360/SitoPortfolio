import React, { useCallback, useState } from 'react';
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
import vatHoudini1 from '../../assets/portfolio/VAT/houdini/2026-11-01_16h45_16.png';
import vatHoudini2 from '../../assets/portfolio/VAT/houdini/2026-11-01_16h46_01.png';
import vatHoudini3 from '../../assets/portfolio/VAT/houdini/2026-11-01_16h46_31.png';
import vatHoudini4 from '../../assets/portfolio/VAT/houdini/2026-11-01_16h47_03.png';
import vatHoudini5 from '../../assets/portfolio/VAT/houdini/2026-11-01_16h48_24.png';
import vatUnreal1 from '../../assets/portfolio/VAT/unreal/2026-10-21_22h31_05.png';
import vatUnreal2 from '../../assets/portfolio/VAT/unreal/2026-10-21_22h43_46.png';
import vatUnreal3 from '../../assets/portfolio/VAT/unreal/blueprint.png';
import vatUnreal4 from '../../assets/portfolio/VAT/unreal/material.png';
import vatUnreal5 from '../../assets/portfolio/VAT/unreal/final1.png';
import vatUnreal6 from '../../assets/portfolio/VAT/unreal/final2.png';
import copsCover from '../../assets/portfolio/COPsTextureSplit/Cover.png';
import copsImg1 from '../../assets/portfolio/COPsTextureSplit/2026-12-12_18h46_31.png';
import copsImg2 from '../../assets/portfolio/COPsTextureSplit/2026-12-12_18h47_35.png';
import copsImg3 from '../../assets/portfolio/COPsTextureSplit/2026-12-12_18h47_42.png';
import copsImg4 from '../../assets/portfolio/COPsTextureSplit/2026-12-12_18h47_50.png';
import copsImg5 from '../../assets/portfolio/COPsTextureSplit/2026-12-14_21h04_31.png';
import copsCloudA from '../../assets/portfolio/COPsTextureSplit/clouds/Cloud A.png';
import copsCloudATest from '../../assets/portfolio/COPsTextureSplit/clouds/CLOUD A Test.png';
import copsCloudB from '../../assets/portfolio/COPsTextureSplit/clouds/Cloud B.png';
import copsCloudBTest from '../../assets/portfolio/COPsTextureSplit/clouds/CLOUD B Test.png';
import copsCloudD from '../../assets/portfolio/COPsTextureSplit/clouds/Cloud D.png';
import copsCloudDTest from '../../assets/portfolio/COPsTextureSplit/clouds/CLOUD D Test.png';
import rootsImg1 from '../../assets/portfolio/RootToolHDA/2026-11-12_09h27_52.png';
import rootsImg2 from '../../assets/portfolio/RootToolHDA/2026-11-17_09h44_39.png';
import rootsImg3 from '../../assets/portfolio/RootToolHDA/2026-11-17_09h45_31.png';
import rootsImg4 from '../../assets/portfolio/RootToolHDA/2026-11-17_11h23_46.png';
import rootsHoudiniImg from '../../assets/portfolio/RootToolHDA/houdini.png';
import rootsParamImg from '../../assets/portfolio/RootToolHDA/parametri.png';
import rootsVar1 from '../../assets/portfolio/RootToolHDA/variations (1).png';
import rootsVar2 from '../../assets/portfolio/RootToolHDA/variations (2).png';
import rootsVar3 from '../../assets/portfolio/RootToolHDA/variations (3).png';
import rootsVar4 from '../../assets/portfolio/RootToolHDA/variations (4).png';
import rootsVar5 from '../../assets/portfolio/RootToolHDA/variations (5).png';
import rootsVar6 from '../../assets/portfolio/RootToolHDA/variations (6).png';
import rootsVar7 from '../../assets/portfolio/RootToolHDA/variations (7).png';
import rootsVar8 from '../../assets/portfolio/RootToolHDA/variations (8).png';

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
                detailedContent: [{ heading: "Forest Generator Logic", text: "Details on the PCG graph nodes used for tree placement and density control." }]
            },
            {
                id: "pcg2",
                title: "PCG Spline Tool",
                image: placeholderImg,
                description: "Procedural placement of objects along a spline path.",
                detailedContent: [{ heading: "Spline Tool Logic", text: "Explanation of how splines drive the instantiation of static meshes." }]
            },
            {
                id: "pcg3",
                title: "PCG Crops Tool",
                image: placeholderImg,
                description: "System for efficient crop scattering on landscape layers.",
                detailedContent: [{ heading: "Crops System", text: "Techniques for large-scale crop rendering and placement." }]
            },
            {
                id: "pcg5",
                title: "PCG Road Tool",
                image: placeholderImg,
                description: "Procedural spline-based road generation and terrain integration tool.",
                detailedContent: [{ heading: "Road Tool Logic", text: "Details on spline-driven road mesh placement, blending, and roadside dressing." }]
            },
            {
                id: "pcg6",
                title: "PCG River Tool",
                image: placeholderImg,
                description: "Procedural river generator with bank scattering and spline flow.",
                detailedContent: [{ heading: "River Tool Logic", text: "Techniques for spline-guided river paths, water materials, and shoreline props." }]
            },
            {
                id: "pcg7",
                title: "PCG Ivy Scatter Tool",
                image: placeholderImg,
                description: "Procedural tool for scattering ivy and climbing foliage across surfaces.",
                detailedContent: [{ heading: "Ivy Scatter Logic", text: "Surface sampling and orientation rules for realistic climbing ivy growth." }]
            },
            {
                id: "pcg8",
                title: "PCG Dynamic Props Placement Tool",
                image: placeholderImg,
                description: "Context-aware procedural prop scattering for rapid environment dressing.",
                detailedContent: [{ heading: "Dynamic Props Logic", text: "Rule-based placement, collision filtering, and variation controls for props." }]
            },
            {
                id: "pcg9",
                title: "PCG Ultimate Cables Tool",
                image: placeholderImg,
                description: "Procedural cable and wire generator with sag and attachment points.",
                detailedContent: [{ heading: "Ultimate Cables Logic", text: "Spline catenary generation and automated instancing of hanging cables." }]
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
                id: "s10",
                title: "Garment Shader",
                image: placeholderImg,
                description: "Advanced garment shading techniques for character apparel.",
                detailedContent: [{ heading: "Garment Shading", text: "Layered materials for complex clothing." }]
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
                image: placeholderImg,
                videoUrl: "https://youtu.be/uUUNInSl1Co",
                description: "Stylized lighting model for non-photorealistic rendering.",
                detailedContent: [{ heading: "Fake Lighting Math", text: "Custom lighting calculations using dot products and ramp textures." }]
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
                id: "ts1",
                title: "Procedural Spline Tool",
                image: placeholderImg,
                description: "Blueprint tool for placing objects along a spline with randomization.",
                detailedContent: [{ heading: "Spline Logic", text: "How the spline component drives the instantiation of static meshes." }]
            },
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
                image: placeholderImg,
                description: "Houdini Digital Asset for generating procedural vines on static meshes.",
                detailedContent: [{ heading: "Vines Logic", text: "Algorithm for climbing vines using shortest path and noise." }]
            },
            {
                id: "ht2",
                title: "Procedural Stone Bridge HDA",
                image: placeholderImg,
                description: "HDA for generating stone bridge variations along a curve.",
                detailedContent: [{ heading: "Stone Bridge HDA", text: "Breakdown of the Houdini Digital Asset for procedural stone bridge generation." }]
            },
            {
                id: "ht3",
                title: "COPs Texture Split",
                image: copsCover,
                description: "Houdini COPs setup to rework texture channels to adapt clouds to SoStylized Clouds System.",
                detailedContent: [
                    { text: "I had to create this setup because of the precise requirements the SoStylized clouds material required for the clouds setup." },
                    { gallery: [copsCloudATest, copsCloudA, copsCloudBTest, copsCloudB, copsCloudDTest, copsCloudD] },
                    { text: "Once received the textures, import it in Houdini and automatically the RGBA channels will be split, reworked and packed again in a new textures with completely different channels.\nR --> Greyscale base color\nG --> Highlight\nB --> Flow animation\nA --> Alpha Mask\n\nThis was used to achieve a stylized look of the sky and was abandoned after switching to a more realistic game style." }
                ],
                gallery: [copsImg1, copsImg2, copsImg3, copsImg4, copsImg5]
            },
            {
                id: "ht4",
                title: "VAT Driven Animation",
                image: vatDrivenImg,
                topVideoUrl: "https://youtu.be/a1pu6OaaIZ8",
                description: "Houdini VAT-driven RBD destruction for a reverse-repair system",
                detailedContent: [
                    { text: "This is the setup for a system called Time Corruption which core gameplay idea is to repair objects with magic when shooting at them. The reverse animation must be visible and to achieve the visual look I used a VAT driven animation in Houdini.\n\nThe setup in Houdini is quite simple, the fracture is made with a RBD Material Fracture and the animation driven by a RBD Bullet Solver to apply some different forces to apply variations for each broken piece required.\n\nVAT Animations can't have collisions connected to each piece, so the player can easily pass through it.\n\nIn the final part of the Houdini graph, I created the logic to create new collisions from the final frame of the animation. This exported broken mesh is the initial state of the system." },
                    { gallery: [vatHoudini2, vatHoudini3, vatHoudini4, vatHoudini5, vatHoudini1] },
                    { video: "https://youtu.be/DO17XbjOWxc" },
                    {
                        heading: "THE WORKFLOW",
                        text: "Initial State: The broken static mesh is placed in the level with collision enabled.\n\nTrigger: When the player interacts with the object (e.g., via the gun), the Blueprint swaps the static mesh for the VAT animated mesh (which has no collision).\n\nAnimation: The repair animation plays.\n\nFinal State: Once the animation finishes, the Blueprint swaps it back to a static mesh in its repaired state, with collision re-enabled."
                    },
                    { gallery: [vatUnreal1, vatUnreal2, vatUnreal3, vatUnreal4, vatUnreal5, vatUnreal6] }
                ]
            },
            {
                id: "ht5",
                title: "Procedural Roots HDA",
                image: rootsVar8,
                topVideoUrl: "https://youtu.be/wuVAkaPV1Y4",
                description: "Creates procedural roots that follow object shapes and cavities.",
                detailedContent: [
                    {
                        text: "The main inspiration for this tool was the ancient temples of Cambodia, in particular Angkor Wat, where trees have taken over the ruins over the centuries.\n\nThe basic HDA setup starts by drawing a simple spline close to the objects where the roots need to grow.\nThese objects are converted into VDBs in Houdini, where the root path is generated based on a point selection.\nThe starting point is the same for all branches; then, for each connected mesh, endpoints are randomly calculated where the secondary branches of the root can generate. The main path of the root is always thicker than the secondary branches.\nAfter the root splines are generated, I added extra parameters for noise variations and twisted roots.\n\nFinally, I also added the option to avoid tagged obstacles along the root path. The roots will avoid growing on these objects and will instead grow around their perimeter."
                    },
                    {
                        gallery: [rootsImg1, rootsImg2, rootsImg3, rootsImg4, rootsHoudiniImg, rootsParamImg]
                    },
                    {
                        heading: "Tool Parameters:",
                        text: "• Roots Number: sets the number of primary branches\n• Secondary Roots Number: sets the number of secondary branches\n• Roots Seed: changes the seed of the roots\n• Roots Offset: changes the roots layout (it works directly on the geometry rather than the seed; lower values between 0 and 0.1 can produce more noticeable patterns)\n• Roots Radius: sets the start size of the whole root\n• Roots Length: sets the length of the generated roots\n• Roots Smoothness: sets how smooth the roots are\n• Roots Thickness: ramp to set how thick the root is from beginning to end. Create different points to have more thickness variation along the root length.\n• Roots Tolerance: sets how closely the roots follow the mesh shape and cavities\n• Roots Noise Freq: sets how noisy the roots will be\n• Roots Noise Amount: sets the noise intensity\n• Enable Roots Twists: enables smaller roots that twist around bigger roots\n• Twisted Roots Radius: sets the start size of the twisted roots\n• Twisted Roots Length: sets the length of the twisted roots\n• Number of Twists: sets the number of twists the roots make\n• Twisted Roots Opening: ramp that sets how close the twisted roots are to the primary roots\n• Twisted Roots Thickness: ramp to set how thick the twisted root is from beginning to end. Create different points to have more thickness variation along the root length.\n\nThe roots will generate with a red material by default for better visualization."
                    },
                    {
                        gallery: [rootsVar1, rootsVar2, rootsVar3, rootsVar4, rootsVar5, rootsVar6, rootsVar7, rootsVar8]
                    }
                ]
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
        id: 4,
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
        id: 5,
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
        id: 6,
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
        id: 7,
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
        id: 1,
        title: "Multimedia Design",
        category: "Visual Effects & Events",
        image: leilaImg,
        videoUrl: "https://www.youtube.com/watch?v=JwbahYdfbN0",
        description: "Includes major projects like 'Leila - The Land of Imagination' (Saudi National Day 2019) and 'Riyadh Season 2021' (Combat Field Design).",
        technologies: ["Unreal Engine 5"]
    }
];

const Portfolio = () => {
    const [selectedProject, setSelectedProject] = useState(null);
    const [unlockedNdaMap, setUnlockedNdaMap] = useState({});
    const [ndaSessionPassword, setNdaSessionPassword] = useState(() => {
        try {
            return sessionStorage.getItem('nda_session_pw') || '';
        } catch {
            return '';
        }
    });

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
                        <div key={project.id} className="project-card" onClick={() => setSelectedProject(project)}>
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
                    onClose={() => setSelectedProject(null)}
                    unlockedNdaMap={unlockedNdaMap}
                    ndaSessionPassword={ndaSessionPassword}
                    onUnlockNda={handleUnlockNda}
                />
            )}
        </section>
    );
};

export default Portfolio;
