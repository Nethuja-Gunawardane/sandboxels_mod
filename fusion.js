elements.deuterium = {
    color: "#25238bff",
    behavior: behaviors.GAS,
    category: "gases",
    state: "gas",
    density: 0.18,

    reactions: {
        "oxygen": { elem1: "heavy_water", elem2: null }
    },
};

elements.tritium = {
    color: "#6124c2ff",
    behavior: behaviors.GAS,
    category: "gases",
    state : "gas",
    density: 0.269,

    reactions: {
        "oxygen": { elem1: "superheavy_water", elem2: null }
    },
};

elements.heavy_water = {

    color: "#6299b9ff",
    behavior: behaviors.LIQUID,
    category: "liquids",
    state: "liquid",
    density: 1105.9,
    hidden: true,

};

elements.superheavy_water = {

    color: "#434066ff",
    behavior: behaviors.LIQUID,
    category: "liquids",
    state: "liquid",
    density: 1210,
    hidden: true,

};

elements.fusion_reactor = {
	color: "#c2b6b6ff",
	behavior: behaviors.WALL,
	category: "machines",
	state: "solid",

    reactions: {
        "hydrogen": { elem2: "helium" },
        "deuterium": { elem2: "helium" },
        "tritium": { elem2: "helium" },
    },
};

elements.nuclear_fusion = {
    color: "#c2b6b6ff",
    tool: function(pixel) {

        if (["hydrogen", "deuterium", "tritium"].includes(pixel.element)) {
            pixel.element = "helium";
        }

    },

    category: "tools",
};

