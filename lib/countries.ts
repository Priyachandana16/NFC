// Country list for the wishlist form. India first, then common countries for Indian customers.
// Shared by the form and the server check.
export const countries: { name: string; dial: string }[] = [
  { name: "India", dial: "+91" },
  { name: "United Arab Emirates", dial: "+971" },
  { name: "United States", dial: "+1" },
  { name: "United Kingdom", dial: "+44" },
  { name: "Canada", dial: "+1" },
  { name: "Australia", dial: "+61" },
  { name: "Singapore", dial: "+65" },
  { name: "Saudi Arabia", dial: "+966" },
  { name: "Qatar", dial: "+974" },
  { name: "Oman", dial: "+968" },
  { name: "Kuwait", dial: "+965" },
  { name: "Bahrain", dial: "+973" },
  { name: "Nepal", dial: "+977" },
  { name: "Bangladesh", dial: "+880" },
  { name: "Sri Lanka", dial: "+94" },
  { name: "Bhutan", dial: "+975" },
  { name: "Maldives", dial: "+960" },
  { name: "Malaysia", dial: "+60" },
  { name: "Germany", dial: "+49" },
  { name: "France", dial: "+33" },
  { name: "Netherlands", dial: "+31" },
  { name: "Ireland", dial: "+353" },
  { name: "New Zealand", dial: "+64" },
  { name: "South Africa", dial: "+27" },
  { name: "Kenya", dial: "+254" },
  { name: "Other", dial: "" },
];

export const countryNames = countries.map((c) => c.name);
