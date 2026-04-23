/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EGBLevel } from './types';

export const LEVEL_BIOMES = [
  {
    level: EGBLevel.FIFTH,
    mcer: 'A1.1',
    title: 'My World',
    description: 'Explore the cloud forest while learning about family and school.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtbBFamtR1ZsCJbAKgp03UEuIq1udExS8pZ_KLqTwybYpsIOYcVPlE4JIJZ3D9jCejcXSjGZ0Y1SYkGfHm_yFj7UOrLisKbhidTJNQ3mPMP_cJQV1uQoOBli-zP_385cn51sN7gCvFXcPlEeFjOtWqBySUZIGnVrUHwdwWHE0nLLUMfnmzWkFDeYnj4UFQjghc5neXMr3V6tnY-pGHX7JpAq68nH81jOitK03PSpTBvC9E9AVGmkRAcN5KS3divZf6UpC8qvg_kis',
    progress: 65,
    locked: false,
    theme: 'emerald',
  },
  {
    level: EGBLevel.SIXTH,
    mcer: 'A1.2',
    title: 'My Community',
    description: 'Travel through the tech-city skyline to learn routines and city life.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA75-aQvXJ-bIibdsd50hT9c_TnQtrxK9A9zet2msCDpX9XTWvPO06QPpze7DxIZttOdi8q498lnrVZFSqCz_PcNx11xUzrckmKbU8njxuletGKzbyGa1YEz7iWBzr7jmNzIrIVgCenXhgrrA_zDLqh-rxnC6tTQg5-geK7U4vFHmUcpf-iyN0QVOtn5uwc6zguqcsrlLLuEvbtNfXUWQOOImaWyrKECEFpfznebrS9KwvrtLhtCj4f7N0C6zX7xtQs-naAYYQH99Q',
    progress: 12,
    locked: false,
    theme: 'secondary',
  },
  {
    level: EGBLevel.SEVENTH,
    mcer: 'A2.1',
    title: 'My Future',
    description: 'Blast off into space to explore innovation, health, and history.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAALe5otJ8aTF3j06l5kJz8j_bbaorijgigebdJfwkkyZFdfcbwLtJXnO7Teo5Jckg2u94DB5UgtOz3ZkaMYlnQ5Esq8ZV508qnf3kJ41v4BGaN_XWXqo1BgR-L250Z10Zrfn7Y2I5wHUZMN1qpYogFlGyL3eJnpIef5hbK0m4s_E-VOPHFh2gLcLk6Be2H21MX0Qu5l8QtP9R6EuvAHcC5LTq0ORKves49RPHJ8gwuQVj5nDP_zTYe2rhzeP1Sx7M_LtsUC51BGo0',
    progress: 0,
    locked: true,
    theme: 'primary',
  },
];

export const MENTOR_IMAGES = {
  DEFAULT: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvS_pjnY6_lxceL6dB0D6xS2UceJ_v9AxOSvgxyOyOktqQ6k0tB1N4MkMI8ne3308c5XYGG-jHJBr4kS1VmiY_cMcSg_s5RmEY6U3hEVcmvDzLNKQeOlWloSpO6u9ImrHvIwp0HVXq5r08x6RUG8RNSiMKq-PauUq2WsgP-dQkGFR5VDUKqutVtbUQJWzl663-O639vA7D2coTqASQRo4Pm-9AfakHFfUIWtVAHYI1sK0uEeGFHK0tHzAxMKACIazkfhydeU1n1Yk',
  ENCOURAGING: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvS_pjnY6_lxceL6dB0D6xS2UceJ_v9AxOSvgxyOyOktqQ6k0tB1N4MkMI8ne3308c5XYGG-jHJBr4kS1VmiY_cMcSg_s5RmEY6U3hEVcmvDzLNKQeOlWloSpO6u9ImrHvIwp0HVXq5r08x6RUG8RNSiMKq-PauUq2WsgP-dQkGFR5VDUKqutVtbUQJWzl663-O639vA7D2coTqASQRo4Pm-9AfakHFfUIWtVAHYI1sK0uEeGFHK0tHzAxMKACIazkfhydeU1n1Yk',
  THINKING: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASd0sGBv77sN3HMbZSzUsHaR7_1g_Ya1CB6Vmk6b2IC2AnKwXJWl2lUYrxEqoLvpzLpce11YkezXKaNkf7xYDSm737txtwby0DBM0NABjShD1Zn3YBuG0God-ZuDuySWwZ9BeVLrqWQTwwGPTAzcJ2c9fGoLtGrZZ9lFygxlPDQg_HCZmHMmVZ_O_gEbLz3wqS-PBJNtUUY7WCY3FFSeuu0L1D10rfj1oohVXvcDmlw0O3bH-uLZarkum3h5EiOMr3yGhbkQvhJz4',
};

export const FAMILY_EXERCISE = [
  {
    id: 'mother',
    word: 'Mother',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCWrZabG654B3MUmSsXcLVAOV_H5Msq5IiNErk32rypAL_yhEroma3UP5rgcMKs4PEyW7Lc2gw2YQiXplwf1KykfTCV87dlGa4pUguC2tIg-ESwDczOHPW4KsKH0lI-PNE_XGzLuFoFZ1k4g6ANziZhSh1TUn2U9zUO0J4N6AEm-HIaH1dOZzBMqZ4UQvQEO8IgJUzOWH494_BCV_B5Nf01Mx4Wj6oX6hgLhw6c--UonhgwACaH-rsdWoKf7c6monmZyg6SQqICYvk',
  },
  {
    id: 'father',
    word: 'Father',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhP51TLtMPz5V-hbH4GdIq2C7Tx6sHvmXD5yoxMJwQDdO9zS1gEI3TsWT1KydgESY9O2Cd0quOdl2JaQhc5LORDhh7ikBTzwJiNEO0Y38liSqNYn196-rp9Sdu9JIRnhunXZWO_hPnE5WJGq732WOv6yKlfvNFCC6NsbiV0K8csYkGo2-Qs9Vxpf4dj_Uzy1yxatKsS5PSj3iOI2F6QyHaekCcJPStHKZpSRZAO4Bwq1R-6I9_bLD7OwbDZKSUsgXSCTLMbgn63W4',
  },
  {
    id: 'brother',
    word: 'Brother',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFvTIxy_0tAjLbaJ4eBPea0FzVcDP2ysUFV4w6QdU6Uq0Ns18P4piLdAi5bQP5_ZNFVx2sn-zjBC7G6x72082eOjqVgJE7CY6ZImQsrEQ_iN5OEMe1axWoxWaLRy4BdbO6gm-oL2zDgYf2o_qk0-ThS7ae-F-Mgioe01U57z_wKBgo9Pjw8WwV68-_Et-D9gZZslczUmDDnoTtxA2VQzgEsKLPREw9a_tBNKnpez38Y1-yp2LVq_0QJstFGrfO4x8JcTqOprjtG9o',
  },
  {
    id: 'sister',
    word: 'Sister',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjynrVCGk7gdR5Qv7JdYppGthqrW8MYN8kw1zZQn_4A9mqya8Q_60gkHMW1Cbeup_0s9y7qKigIBrV-S00zwz5gkT5duyFgIRUV4_6UvkYfl_0gpM6Rn7e5pHLz-F2cV8pWHt9y0TxAwBG4egd_akqr59PeQUsTfV4gLBJMCNKCzUxIIy4afCp6BitmjWLw4oKW6ZlnAwuAJADMNTKc3jwQSO6YkPJX-hKlAiVgpP4bgNtAetshMLVpGAsewA4guoGbnmlfHxistE',
  },
];
