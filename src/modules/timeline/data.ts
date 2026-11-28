import { z } from 'zod';
import rawJourney from '@/assets/journey.json';
import {
    MILESTONE_KEYS,
    type Milestone,
    MilestoneKeySchema,
    MilestoneSchema,
} from './schemas';

const JourneyRecordSchema = z.record(MilestoneKeySchema, MilestoneSchema);
const parsedJourney = JourneyRecordSchema.parse(rawJourney);

const orderedMilestones: readonly Milestone[] = Object.freeze(
    MILESTONE_KEYS.map((key) => parsedJourney[key])
);

export function getMilestones(): readonly Milestone[] {
    return orderedMilestones;
}
