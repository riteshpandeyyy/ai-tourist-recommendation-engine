import destinations from "../data/destinations.js";

export const getRecommendation = async (req, res) => {

  try {

    const {
      season,
      budget,
      type,
      duration,
      group,
      transport,
      weather,
    } = req.body;

    const userPreferences = [
      season?.toLowerCase(),
      budget?.toLowerCase(),
      type?.toLowerCase(),
      duration?.toLowerCase(),
      group?.toLowerCase(),
      transport?.toLowerCase(),
      weather?.toLowerCase(),
    ];

    const scoredPlaces = destinations.map((place) => {

      let score = 0;

      let reasons = [];

      /*
        WEIGHTED SCORING
      */

      if (place.type === type) {
        score += 30;
        reasons.push("matches your preferred destination type");
      }

      if (place.weather === weather) {
        score += 20;
        reasons.push("matches your weather preference");
      }

      if (place.budget === budget) {
        score += 15;
        reasons.push("fits your budget preference");
      }

      if (place.season === season) {
        score += 15;
        reasons.push("ideal for your selected season");
      }

      if (place.group === group) {
        score += 10;
        reasons.push("suitable for your travel group");
      }

      if (place.duration === duration) {
        score += 5;
        reasons.push("fits your travel duration");
      }

      if (place.transport === transport) {
        score += 5;
        reasons.push("supports your transport preference");
      }

      /*
        TAG-BASED SEMANTIC MATCHING
      */

      let tagMatches = 0;

      place.tags?.forEach((tag) => {

        if (
          userPreferences.includes(tag.toLowerCase())
        ) {

          score += 8;
          tagMatches++;

        }

      });

      if (tagMatches >= 2) {

        reasons.push(
          "strong semantic similarity with your interests"
        );

      }

      /*
        PENALTY SYSTEM
      */

      if (
        budget === "Low" &&
        place.budget === "High"
      ) {

        score -= 10;

      }

      if (
        weather === "Cold" &&
        place.weather === "Hot"
      ) {

        score -= 10;

      }

      /*
        CONFIDENCE SCORE
      */

      let confidence = Math.min(
        98,
        Math.max(
          45,
          Math.round((score / 100) * 100)
        )
      );

      /*
        AI EXPLANATION
      */

      let explanation = `
Recommended because it ${reasons.join(", ")}.
This destination aligns well with your travel behavior and preferences.
`;

      return {
        ...place,
        score,
        confidence,
        explanation,
      };

    });

    /*
      SORTING ENGINE
    */

    const sortedPlaces = scoredPlaces
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    res.json({
      success: true,
      places: sortedPlaces,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      success: false,
      message: "Failed to generate recommendations",
    });

  }

};