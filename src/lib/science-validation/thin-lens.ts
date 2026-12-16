import { validateNumericInputs } from "./validator";

export interface ThinLensInput {
  focalLengthMeters: number;
  objectDistanceMeters: number;
}

export interface ThinLensResult {
  ok: boolean;
  imageDistanceMeters: number | null;
  magnification: number | null;
  opticalPowerDiopters: number | null;
  isVirtualImage: boolean | null;
  formula: string;
  reference: string;
  assumptions: string[];
  errors: string[];
}

export function calculateThinLens(input: ThinLensInput): ThinLensResult {
  const formula =
    "1/f = 1/d_o + 1/d_i; m = -d_i / d_o; P = 1 / f (diopters for f in meters)";
  const reference =
    "Paraxial Thin-Lens & Spherical Mirror Optics (Sign Convention: d_o > 0)";
  const assumptions = [
    "Paraxial rays with focal length f != 0 m and real object distance d_o > 0 m",
    "d_o != f so image distance does not diverge to infinity; d_i < 0 indicates a virtual image on the object side",
  ];

  const validation = validateNumericInputs([
    {
      name: "focalLengthMeters",
      value: input.focalLengthMeters,
      unit: "m",
      allowNegative: true,
      allowZero: false,
    },
    {
      name: "objectDistanceMeters",
      value: input.objectDistanceMeters,
      unit: "m",
      min: 0,
      allowZero: false,
      allowNegative: false,
    },
  ]);

  const errors = [...validation.errors];
  if (
    Number.isFinite(input.focalLengthMeters) &&
    Number.isFinite(input.objectDistanceMeters) &&
    Math.abs(input.objectDistanceMeters - input.focalLengthMeters) < 1e-12
  ) {
    errors.push(
      "objectDistanceMeters must not equal focalLengthMeters (image forms at infinity)."
    );
  }

  if (errors.length > 0) {
    return {
      ok: false,
      imageDistanceMeters: null,
      magnification: null,
      opticalPowerDiopters: null,
      isVirtualImage: null,
      formula,
      reference,
      assumptions,
      errors,
    };
  }

  const inverseImageDist =
    1 / input.focalLengthMeters - 1 / input.objectDistanceMeters;
  if (Math.abs(inverseImageDist) < 1e-15) {
    return {
      ok: false,
      imageDistanceMeters: null,
      magnification: null,
      opticalPowerDiopters: null,
      isVirtualImage: null,
      formula,
      reference,
      assumptions,
      errors: [
        "Resulting image distance is degenerate (1/d_i approaches zero).",
      ],
    };
  }

  const imageDistanceMeters = 1 / inverseImageDist;
  const magnification = -imageDistanceMeters / input.objectDistanceMeters;
  const opticalPowerDiopters = 1 / input.focalLengthMeters;
  const isVirtualImage = imageDistanceMeters < 0;

  return {
    ok: true,
    imageDistanceMeters,
    magnification,
    opticalPowerDiopters,
    isVirtualImage,
    formula,
    reference,
    assumptions,
    errors: [],
  };
}
