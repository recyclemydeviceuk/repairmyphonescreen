export const regionData = [
  {
    name: 'North West',
    locations: ['Adlington', 'Bolton', 'Blackburn', 'Blackpool', 'Buckshaw Village', 'Burnley', 'Chorley', 'Cleveleys', 'Clitheroe', 'Darwen', 'Euxton', 'Failsworth', 'Lancaster', 'Leyland', 'Liverpool', 'Lytham', 'Manchester', 'Ormskirk', 'Penwortham', 'Preston', 'Skelmersdale', 'Southport', 'Wigan']
  },
  {
    name: 'North East',
    locations: ['Newcastle', 'Sunderland', 'Darlington', 'Hartlepool', 'Middlesbrough', 'Durham', 'Tynemouth']
  },
  {
    name: 'Midlands',
    locations: ['Birmingham', 'Bradford', 'Coventry', 'Derby', 'Dudley', 'Hereford', 'Leeds', 'Leicester', 'Lichfield', 'Nottingham', 'Shrewsbury', 'Stoke-on-Trent', 'West Bromwich', 'Wolverhampton', 'Worcester']
  },
  {
    name: 'East',
    locations: ['Cambridge', 'Colchester', 'Great Yarmouth', 'Ipswich', 'Luton', 'Norwich', 'Peterborough']
  },
  {
    name: 'South East',
    locations: ['Barking and Dagenham', 'Barnet', 'Bexley', 'Brent', 'Brighton', 'Bromley', 'Camden', 'Canterbury', 'City of London', 'Croydon', 'Ealing', 'Enfield', 'Greenwich', 'Hackney', 'Hammersmith and Fulham', 'Haringey', 'Harrow', 'Havering', 'Hillingdon', 'Hounslow', 'Islington', 'Kensington and Chelsea', 'Kingston upon Thames', 'Lambeth', 'Lewisham', 'London', 'Maidstone', 'Merton', 'Newham', 'Redbridge', 'Richmond upon Thames', 'Southampton', 'Southwark', 'Sutton', 'Tower Hamlets', 'Waltham Forest', 'Wandsworth', 'Westminster']
  },
  {
    name: 'South West',
    locations: ['Bournemouth', 'Bristol', 'Cheltenham', 'Cornwall', 'Exeter', 'Glastonbury', 'Gloucester', 'Newquay', 'Plymouth', 'Poole', 'Salisbury', 'Somerset', 'Weymouth']
  },
  {
    name: 'Scotland',
    locations: ['Aberdeen', 'Ayr', 'Dumfries', 'Dundee', 'Dunfermline', 'Edinburgh', 'Elgin', 'Falkirk', 'Glasgow', 'Inverness', 'Livingston', 'Perth', 'Scotland', 'Stirling']
  },
  {
    name: 'Wales',
    locations: ['Aberystwyth', 'Bangor', 'Brecon', 'Cardiff', 'Llandudno', 'Newport', 'St Davids', 'Swansea', 'Wales', 'Wrexham']
  }
];

// Approximate coordinates for the cities to calculate distances
export const locationCoordinates: Record<string, { lat: number; lng: number }> = {
  // North West
  'Adlington': { lat: 53.613, lng: -2.604 },
  'Bolton': { lat: 53.576, lng: -2.428 },
  'Blackburn': { lat: 53.748, lng: -2.483 },
  'Blackpool': { lat: 53.817, lng: -3.035 },
  'Buckshaw Village': { lat: 53.679, lng: -2.663 },
  'Burnley': { lat: 53.789, lng: -2.240 },
  'Chorley': { lat: 53.653, lng: -2.632 },
  'Cleveleys': { lat: 53.879, lng: -3.038 },
  'Clitheroe': { lat: 53.870, lng: -2.392 },
  'Darwen': { lat: 53.698, lng: -2.463 },
  'Euxton': { lat: 53.664, lng: -2.671 },
  'Failsworth': { lat: 53.513, lng: -2.155 },
  'Lancaster': { lat: 54.047, lng: -2.797 },
  'Leyland': { lat: 53.696, lng: -2.695 },
  'Liverpool': { lat: 53.408, lng: -2.991 },
  'Lytham': { lat: 53.738, lng: -2.964 },
  'Manchester': { lat: 53.480, lng: -2.242 },
  'Ormskirk': { lat: 53.567, lng: -2.885 },
  'Penwortham': { lat: 53.750, lng: -2.723 },
  'Preston': { lat: 53.763, lng: -2.703 },
  'Skelmersdale': { lat: 53.551, lng: -2.781 },
  'Southport': { lat: 53.647, lng: -3.006 },
  'Wigan': { lat: 53.545, lng: -2.632 },
  
  // North East
  'Newcastle': { lat: 54.978, lng: -1.617 },
  'Sunderland': { lat: 54.906, lng: -1.383 },
  'Darlington': { lat: 54.524, lng: -1.554 },
  'Hartlepool': { lat: 54.689, lng: -1.213 },
  'Middlesbrough': { lat: 54.574, lng: -1.235 },
  'Durham': { lat: 54.775, lng: -1.584 },
  'Tynemouth': { lat: 55.017, lng: -1.424 },

  // Midlands
  'Birmingham': { lat: 52.486, lng: -1.890 },
  'Bradford': { lat: 53.795, lng: -1.759 },
  'Coventry': { lat: 52.406, lng: -1.519 },
  'Derby': { lat: 52.922, lng: -1.474 },
  'Dudley': { lat: 52.512, lng: -2.083 },
  'Hereford': { lat: 52.056, lng: -2.716 },
  'Leeds': { lat: 53.800, lng: -1.549 },
  'Leicester': { lat: 52.636, lng: -1.139 },
  'Lichfield': { lat: 52.683, lng: -1.826 },
  'Nottingham': { lat: 52.954, lng: -1.158 },
  'Shrewsbury': { lat: 52.706, lng: -2.752 },
  'Stoke-on-Trent': { lat: 53.002, lng: -2.179 },
  'West Bromwich': { lat: 52.518, lng: -1.996 },
  'Wolverhampton': { lat: 52.586, lng: -2.128 },
  'Worcester': { lat: 52.192, lng: -2.221 },

  // East
  'Cambridge': { lat: 52.205, lng: 0.121 },
  'Colchester': { lat: 51.889, lng: 0.904 },
  'Great Yarmouth': { lat: 52.608, lng: 1.730 },
  'Ipswich': { lat: 52.056, lng: 1.148 },
  'Luton': { lat: 51.878, lng: -0.414 },
  'Norwich': { lat: 52.630, lng: 1.297 },
  'Peterborough': { lat: 52.573, lng: -0.247 },

  // London & South East
  'London': { lat: 51.507, lng: -0.127 },
  'City of London': { lat: 51.512, lng: -0.091 },
  'Westminster': { lat: 51.497, lng: -0.137 },
  'Camden': { lat: 51.529, lng: -0.125 },
  'Islington': { lat: 51.541, lng: -0.102 },
  'Hackney': { lat: 51.545, lng: -0.055 },
  'Tower Hamlets': { lat: 51.509, lng: -0.005 },
  'Greenwich': { lat: 51.482, lng: 0.006 },
  'Lewisham': { lat: 51.461, lng: -0.010 },
  'Southwark': { lat: 51.503, lng: -0.080 },
  'Lambeth': { lat: 51.493, lng: -0.118 },
  'Wandsworth': { lat: 51.456, lng: -0.191 },
  'Hammersmith and Fulham': { lat: 51.492, lng: -0.223 },
  'Kensington and Chelsea': { lat: 51.502, lng: -0.193 },
  'Waltham Forest': { lat: 51.590, lng: -0.013 },
  'Redbridge': { lat: 51.559, lng: 0.074 },
  'Havering': { lat: 51.581, lng: 0.183 },
  'Barking and Dagenham': { lat: 51.560, lng: 0.155 },
  'Newham': { lat: 51.507, lng: 0.046 },
  'Bexley': { lat: 51.454, lng: 0.150 },
  'Bromley': { lat: 51.403, lng: 0.019 },
  'Croydon': { lat: 51.371, lng: -0.097 },
  'Sutton': { lat: 51.361, lng: -0.194 },
  'Merton': { lat: 51.401, lng: -0.195 },
  'Kingston upon Thames': { lat: 51.408, lng: -0.302 },
  'Richmond upon Thames': { lat: 51.440, lng: -0.320 },
  'Hounslow': { lat: 51.474, lng: -0.368 },
  'Hillingdon': { lat: 51.544, lng: -0.476 },
  'Ealing': { lat: 51.513, lng: -0.304 },
  'Brent': { lat: 51.558, lng: -0.281 },
  'Harrow': { lat: 51.583, lng: -0.346 },
  'Barnet': { lat: 51.625, lng: -0.151 },
  'Enfield': { lat: 51.653, lng: -0.079 },
  'Haringey': { lat: 51.600, lng: -0.111 },
  'Brighton': { lat: 50.822, lng: -0.137 },
  'Canterbury': { lat: 51.280, lng: 1.078 },
  'Maidstone': { lat: 51.270, lng: 0.522 },
  'Southampton': { lat: 50.909, lng: -1.404 },

  // South West
  'Bournemouth': { lat: 50.719, lng: -1.880 },
  'Bristol': { lat: 51.454, lng: -2.587 },
  'Cheltenham': { lat: 51.899, lng: -2.078 },
  'Cornwall': { lat: 50.416, lng: -4.733 },
  'Exeter': { lat: 50.726, lng: -3.527 },
  'Glastonbury': { lat: 51.146, lng: -2.715 },
  'Gloucester': { lat: 51.864, lng: -2.238 },
  'Newquay': { lat: 50.413, lng: -5.083 },
  'Plymouth': { lat: 50.375, lng: -4.142 },
  'Poole': { lat: 50.715, lng: -1.987 },
  'Salisbury': { lat: 51.068, lng: -1.795 },
  'Somerset': { lat: 51.014, lng: -3.102 },
  'Weymouth': { lat: 50.609, lng: -2.454 },

  // Scotland
  'Aberdeen': { lat: 57.149, lng: -2.094 },
  'Ayr': { lat: 55.458, lng: -4.629 },
  'Dumfries': { lat: 55.070, lng: -3.605 },
  'Dundee': { lat: 56.462, lng: -2.970 },
  'Dunfermline': { lat: 56.071, lng: -3.437 },
  'Edinburgh': { lat: 55.953, lng: -3.188 },
  'Elgin': { lat: 57.653, lng: -3.335 },
  'Falkirk': { lat: 56.001, lng: -3.783 },
  'Glasgow': { lat: 55.864, lng: -4.251 },
  'Inverness': { lat: 57.477, lng: -4.224 },
  'Livingston': { lat: 55.883, lng: -3.515 },
  'Perth': { lat: 56.395, lng: -3.430 },
  'Scotland': { lat: 56.490, lng: -4.202 },
  'Stirling': { lat: 56.116, lng: -3.936 },

  // Wales
  'Aberystwyth': { lat: 52.415, lng: -4.082 },
  'Bangor': { lat: 53.227, lng: -4.129 },
  'Brecon': { lat: 51.947, lng: -3.390 },
  'Cardiff': { lat: 51.481, lng: -3.179 },
  'Llandudno': { lat: 53.324, lng: -3.825 },
  'Newport': { lat: 51.584, lng: -2.997 },
  'St Davids': { lat: 51.881, lng: -5.269 },
  'Swansea': { lat: 51.621, lng: -3.943 },
  'Wales': { lat: 52.130, lng: -3.783 },
  'Wrexham': { lat: 53.042, lng: -2.992 }
};

export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 3958.8; // Radius of the earth in miles
  const dLat = (lat2 - lat1) * Math.PI / 180;  
  const dLon = (lon2 - lon1) * Math.PI / 180; 
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2); 
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a)); 
  const d = R * c; // Distance in miles
  return d;
}
