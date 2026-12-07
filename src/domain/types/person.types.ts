export const TYPE_PERSON = ["employee", "supplier", "customer"] as const;
export type TypePerson = (typeof TYPE_PERSON)[number];
export const PERSON_STATE = ["online", "offline"] as const;
export type PersonState = (typeof PERSON_STATE)[number];
export const PERSON_GENDER = ["male", "female"] as const;
export type PersonGender = (typeof PERSON_GENDER)[number];

export interface PersonFields {
  state: PersonState;
  gender: PersonGender;
  readonly slug: string;
  type: TypePerson;
  // accountId: string;
   portal: "internal"
}
