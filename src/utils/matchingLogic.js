// Levenshtein distance algorithm
export function levenshteinDistance(s1, s2) {
  if (!s1 || !s1.length) return s2 ? s2.length : 0;
  if (!s2 || !s2.length) return s1.length;

  s1 = s1.toLowerCase();
  s2 = s2.toLowerCase();

  const matrix = [];

  for (let i = 0; i <= s1.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= s2.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= s1.length; i++) {
    for (let j = 1; j <= s2.length; j++) {
      if (s1[i - 1] === s2[j - 1]) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1, // substitution
          matrix[i][j - 1] + 1,     // insertion
          matrix[i - 1][j] + 1      // deletion
        );
      }
    }
  }

  return matrix[s1.length][s2.length];
}

export function calculateStringsSimilarityPercentage(s1, s2) {
  if (!s1 && !s2) return 100;
  if (!s1 || !s2) return 0;
  const distance = levenshteinDistance(s1, s2);
  const maxLength = Math.max(s1.length, s2.length);
  const percentage = ((maxLength - distance) / maxLength) * 100;
  return Math.round(percentage);
}

// Soundex algorithm
export function soundex(s) {
  const a = s.toLowerCase().split('');
  const f = a.shift();
  let r = '', codes = {
    a: '', e: '', i: '', o: '', u: '', y: '', h: '', w: '',
    b: 1, f: 1, p: 1, v: 1,
    c: 2, g: 2, j: 2, k: 2, q: 2, s: 2, x: 2, z: 2,
    d: 3, t: 3,
    l: 4,
    m: 5, n: 5,
    r: 6
  };

  r = f +
    a.map(function(v, i, a) { return codes[v] })
     .filter(function(v, i, a) {
       return ((i === 0) ? v !== codes[f] : v !== a[i - 1]);
     })
     .join('');

  return (r + '000').slice(0, 4).toUpperCase();
}

export function soundexScore(s1, s2) {
  if (!s1 && !s2) return 100;
  if (!s1 || !s2) return 0;
  return soundex(s1) === soundex(s2) ? 100 : 0;
}

export function calculateNameScore(name1, name2) {
  const levScore = calculateStringsSimilarityPercentage(name1, name2);
  const sndScore = soundexScore(name1, name2);
  return Math.round((levScore + sndScore) / 2);
}

export function calculateDobScore(dob1, dob2) {
  if (!dob1 || !dob2) return 0;
  if (dob1 === dob2) return 100;
  
  const d1 = new Date(dob1);
  const d2 = new Date(dob2);
  
  if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return 0;

  if (d1.getFullYear() === d2.getFullYear()) {
    return 60; // Same year, different day/month
  } else if (Math.abs(d1.getFullYear() - d2.getFullYear()) === 1) {
    return 40; // Year differs by 1
  }
  
  return 0; // Else
}

export function calculateLocationScore(loc1, loc2) {
  return calculateStringsSimilarityPercentage(loc1, loc2);
}

// Final Weighted Score Formula:
// Final Score = (Name Score × 0.35) + (Father Name Score × 0.25) + (DOB Score × 0.25) + (Location Score × 0.15)
export function calculateFinalScore(recordA, recordB) {
  const nameScore = calculateNameScore(recordA.name || '', recordB.name || '');
  const fatherNameScore = calculateNameScore(recordA.fatherName || '', recordB.fatherName || '');
  const dobScore = calculateDobScore(recordA.dob, recordB.dob);
  const locationScore = calculateLocationScore(recordA.location || '', recordB.location || '');

  const finalScore = Math.round(
    nameScore * 0.35 +
    fatherNameScore * 0.25 +
    dobScore * 0.25 +
    locationScore * 0.15
  );

  let verdict = '';
  if (finalScore >= 70) {
    verdict = 'Likely Match';
  } else if (finalScore >= 40) {
    verdict = 'Possible Match';
  } else {
    verdict = 'No Match';
  }

  // Generate Explanation
  let explanationParts = [];
  
  if (nameScore > 80) {
    explanationParts.push("Names are highly similar, likely a transliteration variation.");
  } else if (nameScore > 50) {
    explanationParts.push("Names have partial similarities or phonetic overlaps.");
  } else {
    explanationParts.push("Names differ significantly.");
  }

  if (dobScore === 100) {
    explanationParts.push("Exact date of birth match.");
  } else if (dobScore === 60) {
    explanationParts.push("Date of birth shares the same year, possible data entry error in day/month.");
  } else if (dobScore === 40) {
    explanationParts.push("Date of birth year differs by 1, potential margin of error.");
  } else {
    explanationParts.push("Dates of birth do not align.");
  }

  if (locationScore > 80) {
    explanationParts.push("Locations are highly consistent.");
  } else if (locationScore < 40) {
    explanationParts.push("Locations differ significantly, may indicate different individuals if other metrics are low.");
  }

  const smartExplanation = explanationParts.join(" ");

  return {
    finalScore,
    breakdown: {
      name: nameScore,
      fatherName: fatherNameScore,
      dob: dobScore,
      location: locationScore
    },
    verdict,
    smartExplanation
  };
}
