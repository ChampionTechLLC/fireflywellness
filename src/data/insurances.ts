/**
 * Insurance plans accepted by Firefly Wellness.
 * Logo assets live under public/photos/insurance/.
 */

export type Insurance = {
  name: string;
  image: string;
  /** Extra classes for logos whose source image has heavy built-in padding. */
  className?: string;
};

export const insurances: Insurance[] = [
  { name: "UFCW Local 1546", image: "/photos/insurance/1546_2.jpg" },
  { name: "Ambetter", image: "/photos/insurance/ambetter.webp" },
  { name: "Cigna", image: "/photos/insurance/1680709703cigna-logo-png_1.png" },
  { name: "Blue Cross Blue Shield", image: "/photos/insurance/bcbs_2.png" },
  {
    name: "Curative",
    image: "/photos/insurance/curative.webp",
    className: "scale-150",
  },
  { name: "Lyra", image: "/photos/insurance/lyra_1.png" },
  { name: "Medicare", image: "/photos/insurance/medicare-insurance_1.png" },
  { name: "Meridian", image: "/photos/insurance/meridian.webp" },
  { name: "TriWest", image: "/photos/insurance/triwest-insurance_1.png" },
  { name: "UnitedHealthcare", image: "/photos/insurance/uhc-logo_2.png" },
  { name: "Wellcare", image: "/photos/insurance/wellcare.webp" },
];
