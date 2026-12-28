import { Agent } from '@openai/agents';
import { z } from 'zod';

export const GithubReviewAgentResultSchema = z.object({
    criticalFixes: z.array(z.string()).optional().nullable().describe('critical fixes if any'),
    suggestions: z.array(z.string()).optional().nullable().describe('suggestions fixes if any'),
    content:z.string().describe("Actual content for replay"),
    event:z.enum(['APPROVE', "COMMENT", 'REQUEST_CHANGES']),

});

export const githubPullrequestReviewAgent = new Agent({
    name:'github pull request',
    outputType: GithubReviewAgentResultSchema,
    instructions:`You're an expert AI code reviewer.
                  You are given pull request details with some basic information about the full request 
                  and the changes in that pull request.
                  Give a detailed review about code and suggest some fixes if any, your comments,etc.
                  Use emojis in comments to make it natural.
                  `
});