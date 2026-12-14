function respondentWeight(d) {
    const weight = Number(d.wt);
    return Number.isFinite(weight) ? weight : 0;
}

function preprocessIsraelPalestine(rows) {
    const groups = d3.rollup(
        rows,
        group => ({
            count: group.length,
            weight: d3.sum(group, respondentWeight)
        }),
        d => {
            const value = (d.israelPalestine ?? "").trim();
            return value === "" ? "Missing" : value;
        },
        d => {
            const gender = (d.gender ?? "").trim();
            return gender === "" ? "Missing" : gender;
        }
    );

    return Array.from(groups, ([mii, genderMap]) => {
        const segments = Array.from(genderMap, ([gender, stats]) => ({
            gender,
            count: stats.count,
            weight: stats.weight
        }));

        return {
            mii,
            count: d3.sum(segments, segment => segment.count),
            weight: d3.sum(segments, segment => segment.weight),
            segments
        };
    });
}

function loadSurveyRows() {
    return d3.csv("./converted_dataset.csv");
}
