import { LevelDefinition } from '../../types/game';
import { LEVELS_PART_1 } from './part1';
import { LEVELS_PART_2 } from './part2';
import { LEVELS_PART_3 } from './part3';
import { LEVELS_PART_4 } from './part4';
import { LEVELS_PART_5 } from './part5';

export const ALL_LEVELS: LevelDefinition[] = [
  ...LEVELS_PART_1,
  ...LEVELS_PART_2,
  ...LEVELS_PART_3,
  ...LEVELS_PART_4,
  ...LEVELS_PART_5,
];

export const MAIN_LEVELS: LevelDefinition[] = ALL_LEVELS.filter((l) => !l.isBonus);
export const BONUS_LEVELS: LevelDefinition[] = ALL_LEVELS.filter((l) => l.isBonus);

export function getLevelById(id: number): LevelDefinition | undefined {
  return ALL_LEVELS.find((l) => l.id === id);
}
