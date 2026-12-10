export interface Service {
    id: string;
    title: string;
    meta: string;
    shortDescription: string;
    description: string;
    applicationsShort: string;
    applications: string[];
    deliverables: string[];
    capabilities: string[];
    technologies?: string[];
    /** File in src/assets/, following services-N.png (N = position in this list) */
    image: string;
    /** Optional extra images in src/assets/, e.g. "services-1-b.png" */
    /** Optional video in src/assets/, e.g. "services-13.mp4". Replaces the main image on the detail page. */
    video?: string;
    gallery?: string[];
}

export const services: Service[] = [
    {
        id: "uav-survey",
        title: "UAV Survey Planning and Data Acquisition",
        meta: "UAV Operations · Field Data Acquisition",
        shortDescription:
            "Plan and coordinate drone-based surveys to collect high-quality spatial data for mapping, monitoring, and technical projects.",
        description:
            "Design of UAV data acquisition campaigns matched to the project's accuracy, resolution, and coverage requirements. The service covers mission planning, field coordination, and documentation of the acquired data so that it is ready for processing. Acquisition and processing can be contracted together or separately.",
        applicationsShort: "Topographic mapping, agriculture, infrastructure and construction sites.",
        applications: [
            "Topographic mapping",
            "Agriculture",
            "Infrastructure surveys",
            "Construction sites",
            "Environmental monitoring",
        ],
        deliverables: [
            "UAV imagery datasets",
            "Flight plans",
            "Flight logs",
            "Georeferenced field data",
            "Acquisition and coverage reports",
        ],
        capabilities: [
            "Mission planning",
            "Flight parameters",
            "Ground sampling distance (GSD)",
            "Image overlap",
            "Sensor selection",
            "GNSS/RTK positioning",
            "Field data acquisition",
        ],
        image: "services-1.png",
    },
    {
        id: "uav-multispectral",
        title: "UAV Multispectral and Thermal Image Processing",
        meta: "UAV Remote Sensing · Spectral and Thermal Analysis",
        shortDescription:
            "Transform UAV multispectral and thermal imagery into calibrated, analysis-ready datasets for vegetation assessment and environmental monitoring.",
        description:
            "Processing of multispectral and thermal UAV imagery, including radiometric calibration with calibration panels, band alignment, and generation of vegetation indices and thermal products. The workflow follows the same approach used in agricultural research campaigns, with quality control at each stage and integration of field data where available.",
        applicationsShort: "Precision agriculture, crop monitoring, plant phenotyping and irrigation studies.",
        applications: [
            "Precision agriculture",
            "Crop monitoring",
            "Plant phenotyping",
            "Irrigation studies",
            "Vegetation assessment",
        ],
        deliverables: [
            "Multispectral orthomosaics",
            "Reflectance maps",
            "Vegetation index maps",
            "Thermal mosaics",
            "Spectral datasets",
            "Zonal statistics",
        ],
        capabilities: [
            "Radiometric calibration",
            "Calibration panel processing",
            "Band alignment",
            "Vegetation indices",
            "Thermal image processing",
            "Multitemporal analysis",
            "Field-data integration",
        ],
        technologies: [
            "MicaSense RedEdge",
            "MicaSense Altum",
            "NDVI, SR, EVI, OSAVI, MCARI",
            "Python",
            "R",
            "QGIS",
        ],
        image: "services-2.png",
    },
    {
        id: "uav-photogrammetry",
        title: "UAV Photogrammetry and 3D Mapping",
        meta: "Photogrammetry · 3D Reconstruction · Mapping",
        shortDescription:
            "Process drone-based RGB imagery into accurate photogrammetric products for terrain mapping, 3D reconstruction, and surface measurement.",
        description:
            "Photogrammetric processing of RGB UAV imagery into orthomosaics, surface and terrain models, and 3D reconstructions. Accuracy depends on image quality and ground control, and is documented in an accuracy assessment. Products are technical deliverables and are not legally certified surveys.",
        applicationsShort: "Topography, construction, mining and land management.",
        applications: [
            "Topography",
            "Construction",
            "Mining",
            "Land management",
            "Engineering surveys",
        ],
        deliverables: [
            "Orthomosaics",
            "Digital surface models (DSM)",
            "Digital terrain models (DTM), where supported by the data",
            "Dense point clouds",
            "3D meshes",
            "Contour lines",
            "Elevation profiles",
            "Volume estimates",
        ],
        capabilities: [
            "Photogrammetric processing",
            "Image alignment",
            "Camera calibration",
            "Point cloud generation",
            "Surface reconstruction",
            "Georeferencing",
            "Accuracy assessment",
        ],
        technologies: ["Agisoft Metashape", "Pix4D", "QGIS", "GeoTIFF", "LAS/LAZ"],
        image: "services-3.png",
    },
    {
        id: "lidar-survey-planning",
        title: "LiDAR Survey Planning and Acquisition Support",
        meta: "LiDAR · Survey Design · Data Acquisition",
        shortDescription:
            "Define and support LiDAR acquisition strategies to obtain point cloud datasets suitable for terrain modeling, mapping, and spatial analysis.",
        description:
            "Technical support for defining a LiDAR acquisition: survey specifications, point density requirements, flight geometry, and control strategy. This is a planning and specification service. It does not imply ownership or operation of LiDAR sensors.",
        applicationsShort: "Topographic surveys, forestry, infrastructure corridors and mining.",
        applications: [
            "Topographic surveys",
            "Forestry",
            "Infrastructure corridors",
            "Mining",
            "Vegetation structure",
            "Terrain mapping",
        ],
        deliverables: [
            "LiDAR mission plans",
            "Acquisition specifications",
            "Sensor and platform requirements",
            "Flight parameters",
            "Control-point strategy",
            "Acquisition QA/QC reports",
        ],
        capabilities: [
            "Survey planning",
            "Sensor configuration",
            "Point density requirements",
            "Flight geometry",
            "GNSS/IMU considerations",
            "Ground control planning",
            "Acquisition quality assessment",
        ],
        image: "services-4.png",
    },
    {
        id: "lidar-processing",
        title: "LiDAR Point Cloud Processing and Classification",
        meta: "LiDAR Processing · Point Cloud Analysis",
        shortDescription:
            "Process and organize existing LiDAR datasets into classified point clouds and derived geospatial products for mapping and technical analysis.",
        description:
            "Inspection, cleaning, and classification of existing LiDAR point clouds, followed by derivation of terrain and canopy products. The service starts from data you already have. Classification quality depends on point density and acquisition conditions, which are reported in a QA/QC summary.",
        applicationsShort: "Topography, forestry, infrastructure and terrain modeling.",
        applications: [
            "Topography",
            "Forestry",
            "Infrastructure",
            "Mining",
            "Vegetation analysis",
            "Terrain modeling",
        ],
        deliverables: [
            "Cleaned LAS/LAZ datasets",
            "Classified point clouds",
            "Ground and vegetation classes",
            "DTM and DSM",
            "Canopy height models (CHM)",
            "Point cloud quality reports",
        ],
        capabilities: [
            "Point cloud inspection",
            "Noise filtering",
            "Ground classification",
            "Vegetation classification",
            "Segmentation",
            "Raster derivation",
            "QA/QC",
        ],
        technologies: ["LAS/LAZ", "GeoTIFF", "QGIS", "Python"],
        image: "services-5.png",
    },
    {
        id: "gis-cartography",
        title: "GIS, Cartography and Spatial Analysis",
        meta: "Geographic Information Systems · Spatial Analytics",
        shortDescription:
            "Develop structured GIS projects, spatial databases, and thematic maps that transform geographic information into practical decision-support products.",
        description:
            "Development of GIS projects from raw spatial data: georeferencing, digitization, database design, spatial analysis, and cartographic production. The goal is a clean, documented dataset and maps that support planning, engineering, and research decisions.",
        applicationsShort: "Territorial planning, engineering, environmental assessment and infrastructure.",
        applications: [
            "Territorial planning",
            "Engineering",
            "Environmental assessment",
            "Infrastructure",
            "Land management",
            "Research",
        ],
        deliverables: [
            "GIS projects",
            "Thematic maps",
            "Spatial databases",
            "Raster and vector datasets",
            "Terrain analysis products",
            "Spatial reports",
        ],
        capabilities: [
            "Georeferencing",
            "Digitization",
            "Spatial database design",
            "Raster and vector processing",
            "Spatial queries",
            "Geoprocessing",
            "Cartographic design",
        ],
        technologies: ["QGIS", "ArcGIS Pro", "PostgreSQL/PostGIS", "PyQGIS", "ArcPy"],
        image: "services-6.png",
    },
    {
        id: "satellite-earth-observation",
        title: "Satellite Remote Sensing and Earth Observation",
        meta: "Satellite Imagery · Earth Observation",
        shortDescription:
            "Discover, process, and analyze satellite imagery to monitor land cover, vegetation, and environmental changes across space and time.",
        description:
            "Search, preprocessing, and analysis of public and commercial satellite imagery to monitor land and vegetation over time. Satellite data can be combined with UAV data to link field-scale detail with regional context.",
        applicationsShort: "Agriculture, land management, environmental monitoring and disaster response.",
        applications: [
            "Agriculture",
            "Land management",
            "Environmental monitoring",
            "Disaster response",
            "Geology",
            "Regional assessment",
        ],
        deliverables: [
            "Processed satellite imagery",
            "Vegetation index maps",
            "Land cover maps",
            "Change detection products",
            "Multitemporal datasets",
            "Spatial analysis reports",
        ],
        capabilities: [
            "Satellite data discovery",
            "Image preprocessing",
            "Spectral indices",
            "Land cover classification",
            "Change detection",
            "UAV-satellite data integration",
        ],
        technologies: ["Sentinel-2", "PlanetScope", "STAC", "Python", "GDAL", "Rasterio", "QGIS"],
        image: "services-7.png",
    },
    {
        id: "geospatial-automation",
        title: "Geospatial Data Engineering and Automation",
        meta: "Geospatial Software · Data Pipelines · Automation",
        shortDescription:
            "Build reproducible geospatial workflows that automate data processing, integration, validation, and delivery across GIS and remote sensing projects.",
        description:
            "Design and implementation of scripted workflows that replace repetitive manual GIS and remote sensing tasks. Each pipeline includes validation checks and documentation so results are reproducible and can be maintained by your team.",
        applicationsShort: "Research centers, engineering firms and consultancies with recurring data workflows.",
        applications: [
            "Research centers",
            "Engineering firms",
            "Geospatial consultancies",
            "Environmental monitoring",
            "Agricultural data systems",
        ],
        deliverables: [
            "Automated processing scripts",
            "Geospatial ETL workflows",
            "Structured datasets",
            "Spatial database integrations",
            "Validation reports",
            "Technical documentation",
        ],
        capabilities: [
            "Python automation",
            "Geospatial ETL",
            "Batch raster and vector processing",
            "API integration",
            "Data validation and QA/QC",
            "Metadata management",
        ],
        technologies: ["Python", "GDAL", "Rasterio", "GeoPandas", "SQL", "PostgreSQL/PostGIS"],
        image: "services-8.png",
    },
    {
        id: "geoai-machine-learning",
        title: "GeoAI and Machine Learning for Geospatial Applications",
        meta: "Geospatial AI · Machine Learning · Predictive Modeling",
        shortDescription:
            "Apply machine learning methods to spatial, spectral, and environmental datasets to identify patterns, classify geographic features, and support data-driven assessments.",
        description:
            "Supervised classification and predictive modeling applied to spectral and spatial datasets, with explicit validation and evaluation of results. Methods are selected according to the data and the question, and limitations are reported alongside the outputs.",
        applicationsShort: "Agricultural monitoring, vegetation assessment and land cover mapping.",
        applications: [
            "Agricultural monitoring",
            "Vegetation assessment",
            "Land cover mapping",
            "Environmental analysis",
            "Spatial research",
        ],
        deliverables: [
            "Classification maps",
            "Predictive model outputs",
            "Spectral feature datasets",
            "Model evaluation reports",
            "Spatial prediction layers",
        ],
        capabilities: [
            "Feature extraction",
            "Feature selection",
            "Model training",
            "Validation and evaluation",
            "Integration into GIS workflows",
        ],
        technologies: ["Random Forest", "Support Vector Machines (SVM)", "Multilayer Perceptrons (MLP)", "Python", "R"],
        image: "services-9.png",
    },
    {
        id: "statistical-analysis",
        title: "Statistical Analysis and Geospatial Data Science",
        meta: "Statistical Modeling · Scientific Data Analysis",
        shortDescription:
            "Analyze experimental, environmental, and spatial datasets using statistical methods to identify relationships, quantify variability, and support scientific conclusions.",
        description:
            "Statistical analysis of experimental and spatial data, from cleaning and exploration to inferential modeling, with clear figures and reproducible reports. Suited to field experiments and research datasets that need defensible, well-documented results.",
        applicationsShort: "Agricultural research, environmental science and experimental studies.",
        applications: [
            "Agricultural research",
            "Environmental science",
            "Applied geosciences",
            "Experimental studies",
            "Scientific research",
        ],
        deliverables: [
            "Exploratory data analysis",
            "Statistical summaries",
            "Model results",
            "Analytical figures",
            "Data visualizations",
            "Reproducible analysis reports",
        ],
        capabilities: [
            "Data cleaning",
            "Exploratory analysis",
            "Descriptive and inferential statistics",
            "Regression and correlation",
            "Principal Component Analysis (PCA)",
            "Mixed-effects models",
        ],
        technologies: ["R", "Python", "NumPy", "Pandas"],
        image: "services-10.png",
    },
    {
        id: "terrain-3d-modeling",
        title: "3D Geospatial Modeling and Terrain Analysis",
        meta: "3D Modeling · Digital Terrain Analysis",
        shortDescription:
            "Transform elevation and spatial datasets into 3D terrain representations and analytical products for understanding surface morphology and spatial relationships.",
        description:
            "Production of terrain models and derived products from elevation data, together with 3D visualizations that make surface form and spatial relationships easier to interpret.",
        applicationsShort: "Geomorphology, geology, mining and watershed assessment.",
        applications: [
            "Geomorphology",
            "Geology",
            "Mining",
            "Civil engineering",
            "Watershed assessment",
            "Terrain evaluation",
        ],
        deliverables: [
            "Digital elevation models (DEM)",
            "Terrain derivatives",
            "3D terrain models",
            "Elevation profiles",
            "Slope and aspect maps",
            "Surface visualizations",
        ],
        capabilities: [
            "DEM processing",
            "Surface reconstruction",
            "Terrain modeling",
            "Slope and aspect analysis",
            "Elevation profiling",
            "3D visualization",
        ],
        technologies: ["QGIS", "GRASS GIS", "Blender"],
        image: "services-11.png",
    },
    {
        id: "applied-geosciences",
        title: "Applied Geosciences and Geological Data Support",
        meta: "Applied Geosciences · Geological and Geophysical Data",
        shortDescription:
            "Organize, integrate, process, and visualize geological and geophysical datasets to support applied Earth science research and technical projects.",
        description:
            "Data management, processing support, and visualization for geological and geophysical datasets, such as borehole logs. This service covers data handling and visualization. It does not include licensed geological interpretation or professional geological certification.",
        applicationsShort: "Geological research, geophysics and exploration support.",
        applications: [
            "Geological research",
            "Geophysics",
            "Exploration support",
            "Geomorphology",
            "Subsurface data analysis",
        ],
        deliverables: [
            "Structured geological datasets",
            "Borehole data visualizations",
            "Geophysical log plots",
            "Spatial geological databases",
            "3D subsurface visualizations",
        ],
        capabilities: [
            "Borehole data management",
            "Geophysical log processing support",
            "Spectral analysis",
            "Spatial data integration",
            "3D visualization",
        ],
        technologies: ["GRASS GIS", "R", "QGIS", "PostgreSQL/PostGIS", "Blender"],
        image: "services-12.png",
    },
    {
        id: "infrastructure-support",
        title: "Infrastructure, Civil Engineering and Construction Support",
        meta: "Infrastructure · Civil Engineering · Construction",
        shortDescription:
            "Provide geospatial mapping and terrain information from UAV, photogrammetric, LiDAR, and existing survey datasets to support engineering and construction activities.",
        description:
            "Geospatial products that support engineering and construction work, built from UAV, photogrammetric, LiDAR, or existing survey data. Deliverables are technical support products and are not legally certified measurements or engineering sign-off.",
        applicationsShort: "Roads, construction sites, civil works and site monitoring.",
        applications: [
            "Roads",
            "Construction sites",
            "Civil works",
            "Infrastructure corridors",
            "Earthworks",
            "Site monitoring",
        ],
        deliverables: [
            "Georeferenced orthomosaics",
            "Terrain and surface models",
            "Elevation profiles",
            "Corridor maps",
            "Volume estimates",
            "GIS deliverables",
        ],
        capabilities: [
            "UAV mapping",
            "Photogrammetry",
            "Terrain modeling",
            "Point cloud processing",
            "Surface comparison",
            "Spatial analysis",
            "GIS integration",
        ],
        image: "services-13.png",
        video: "services-13.mp4",
    },
    {
        id: "environmental-monitoring",
        title: "Environmental and Natural Resource Monitoring",
        meta: "Environmental Remote Sensing · Natural Resource Assessment",
        shortDescription:
            "Use satellite imagery, UAV data, and terrain information to assess vegetation, land cover, and environmental changes across natural and managed landscapes.",
        description:
            "Assessment of vegetation, land cover, and environmental change using satellite, UAV, and terrain data. Results are delivered as maps and indicators that can be repeated over time to track change.",
        applicationsShort: "Forestry, watersheds, conservation and land management.",
        applications: [
            "Forestry",
            "Watersheds",
            "Conservation",
            "Vegetation monitoring",
            "Land management",
            "Natural resource assessment",
        ],
        deliverables: [
            "Vegetation maps",
            "Land cover maps",
            "Environmental indicators",
            "Watershed analysis products",
            "Multitemporal change maps",
            "Spatial reports",
        ],
        capabilities: [
            "Remote sensing",
            "Vegetation analysis",
            "Land cover mapping",
            "Watershed analysis",
            "Change detection",
            "Terrain analysis",
            "Environmental data integration",
        ],
        technologies: ["Sentinel-2", "PlanetScope", "QGIS", "Python"],
        image: "services-14.png",
    },
    {
        id: "consulting-training",
        title: "Technical Consulting, Training and Research Support",
        meta: "Technical Consulting · Training · Scientific Support",
        shortDescription:
            "Provide technical guidance, workflow development, and practical training in GIS, remote sensing, photogrammetry, and geospatial data processing.",
        description:
            "Technical guidance and hands-on training for teams that need to set up, review, or improve geospatial workflows. Includes documented procedures and reproducible scripts so the knowledge stays with your team.",
        applicationsShort: "Organizations, research groups, universities and geospatial teams.",
        applications: [
            "Organizations",
            "Research groups",
            "Universities",
            "Engineering professionals",
            "Geospatial teams",
        ],
        deliverables: [
            "Technical assessments",
            "Workflow recommendations",
            "Training materials",
            "Documented procedures",
            "Reproducible scripts",
            "Research data products",
        ],
        capabilities: [
            "GIS consulting",
            "Workflow assessment",
            "Spatial database guidance",
            "Remote sensing support",
            "Technical documentation",
            "GIS and Python training",
        ],
        image: "services-15.png",
    },
];