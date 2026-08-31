/* Demo seed data: fictional provider profiles only. Replace with consented,
   verified providers from your backend before launch. */
const CITY_HELPERS = {
  Bengaluru: [
    { name: 'Ananya R.', initials: 'AR', area: 'Koramangala', skills: ['Cleaning', 'Laundry'], rating: 4.9, jobs: 214, eta: 12 },
    { name: 'Meera K.', initials: 'MK', area: 'HSR Layout', skills: ['Cooking', 'Cleaning'], rating: 4.8, jobs: 188, eta: 16 },
    { name: 'Kavya S.', initials: 'KS', area: 'Indiranagar', skills: ['Cleaning', 'Other help'], rating: 4.9, jobs: 301, eta: 18 }
  ],
  Delhi: [
    { name: 'Riya P.', initials: 'RP', area: 'Saket', skills: ['Cleaning', 'Cooking'], rating: 4.9, jobs: 276, eta: 14 },
    { name: 'Simran G.', initials: 'SG', area: 'Hauz Khas', skills: ['Laundry', 'Cleaning'], rating: 4.8, jobs: 165, eta: 17 },
    { name: 'Pooja N.', initials: 'PN', area: 'Dwarka', skills: ['Other help', 'Cleaning'], rating: 4.7, jobs: 142, eta: 19 }
  ],
  Mumbai: [
    { name: 'Asha V.', initials: 'AV', area: 'Andheri West', skills: ['Cleaning', 'Laundry'], rating: 4.9, jobs: 342, eta: 13 },
    { name: 'Neha J.', initials: 'NJ', area: 'Bandra', skills: ['Cooking', 'Cleaning'], rating: 4.8, jobs: 205, eta: 15 },
    { name: 'Sonal D.', initials: 'SD', area: 'Powai', skills: ['Other help', 'Laundry'], rating: 4.8, jobs: 179, eta: 18 }
  ],
  Pune: [
    { name: 'Isha M.', initials: 'IM', area: 'Koregaon Park', skills: ['Cleaning', 'Cooking'], rating: 4.9, jobs: 198, eta: 11 },
    { name: 'Tanvi B.', initials: 'TB', area: 'Baner', skills: ['Laundry', 'Cleaning'], rating: 4.8, jobs: 154, eta: 14 },
    { name: 'Nisha A.', initials: 'NA', area: 'Kharadi', skills: ['Cleaning', 'Other help'], rating: 4.7, jobs: 121, eta: 19 }
  ],
  Dehradun: [
    { name: 'Sakshi T.', initials: 'ST', area: 'Rajpur Road', skills: ['Cleaning', 'Cooking'], rating: 4.9, jobs: 112, eta: 15 },
    { name: 'Priya C.', initials: 'PC', area: 'Ballupur', skills: ['Laundry', 'Cleaning'], rating: 4.8, jobs: 97, eta: 18 },
    { name: 'Renu B.', initials: 'RB', area: 'Clement Town', skills: ['Other help', 'Cleaning'], rating: 4.7, jobs: 84, eta: 21 }
  ],
  Hyderabad: [
    { name: 'Divya L.', initials: 'DL', area: 'Madhapur', skills: ['Cleaning', 'Laundry'], rating: 4.9, jobs: 226, eta: 13 },
    { name: 'Shreya V.', initials: 'SV', area: 'Gachibowli', skills: ['Cooking', 'Cleaning'], rating: 4.8, jobs: 172, eta: 16 },
    { name: 'Lakshmi R.', initials: 'LR', area: 'Kondapur', skills: ['Other help', 'Cleaning'], rating: 4.7, jobs: 139, eta: 20 }
  ]
};

// Expand the demo directory to 100 anonymized, fictional provider profiles.
// Distribution: 17 each in Bengaluru, Delhi, Mumbai and Pune; 16 each in
// Dehradun and Hyderabad. Do not use this seed data as real provider records.
const CITY_TARGETS = { Bengaluru: 17, Delhi: 17, Mumbai: 17, Pune: 17, Dehradun: 16, Hyderabad: 16 };
const CITY_AREAS = {
  Bengaluru: ['Koramangala', 'HSR Layout', 'Indiranagar', 'Whitefield', 'Jayanagar'],
  Delhi: ['Saket', 'Hauz Khas', 'Dwarka', 'Rohini', 'Lajpat Nagar'],
  Mumbai: ['Andheri West', 'Bandra', 'Powai', 'Dadar', 'Chembur'],
  Pune: ['Koregaon Park', 'Baner', 'Kharadi', 'Wakad', 'Viman Nagar'],
  Dehradun: ['Rajpur Road', 'Ballupur', 'Clement Town', 'Jakhan', 'Prem Nagar'],
  Hyderabad: ['Madhapur', 'Gachibowli', 'Kondapur', 'Banjara Hills', 'Kukatpally']
};
const DEMO_SKILLS = [['Cleaning', 'Laundry'], ['Cooking', 'Cleaning'], ['Other help', 'Cleaning'], ['Laundry', 'Other help']];
Object.entries(CITY_TARGETS).forEach(([city, target]) => {
  while (CITY_HELPERS[city].length < target) {
    const number = CITY_HELPERS[city].length + 1;
    const code = `${city.slice(0, 3).toUpperCase()}-${String(number).padStart(2, '0')}`;
    CITY_HELPERS[city].push({
      name: `Verified Helper ${code}`,
      initials: `H${number}`,
      area: CITY_AREAS[city][number % CITY_AREAS[city].length],
      skills: DEMO_SKILLS[number % DEMO_SKILLS.length],
      rating: Number((4.6 + (number % 4) / 10).toFixed(1)),
      jobs: 80 + number * 13,
      eta: 11 + (number % 12)
    });
  }
});
