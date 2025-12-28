require('dotenv').config();
const { test, expect } = require('@playwright/test');
const { loginFunction, addEmportalTask } = require('./emportalAPIUtil');
const { taskPayload } = require('./task');

test.describe("Emportal Weekly Submission Tests", () => {

    test("Login to Page", async ({ request }) => {

        const authToken = await loginFunction(request);
        console.log("Authentication Token:", authToken);
        expect(authToken).toBeDefined();

        //Add task for the weekly submission
       const taskForWeeklySubmission = [
            {
            status: 'PENDING',
            assignedTo: 2215,
            taskName: 'StandUp calls and Estimates',
            estimatedHours: 10 * 60 * 60,
            description: `Includes following call :
            1-Internal standup
            2-HYD standup
            3-Cypress automation standup
            4-HYD estimates call
            5-QA Sync`,
            startDate: '2025-12-15',
            endDate: '2025-12-19',
            project: 'Stax Payments',
            category: 'StandUp Call'
        },
        {
            status: 'PENDING',
            assignedTo: 2215,
            taskName: 'Code Review',
            estimatedHours: 3 * 60 * 60,
            description: `Do the CodeReview Process`,
            startDate: '2025-12-15',
            endDate: '2025-12-19',
            project: 'Stax Payments',
            category: 'Code Review'
        },
        {
            status: 'PENDING',
            assignedTo: 2215,
            taskName: 'Test Scenario Creation from HYD Ticket',
            estimatedHours: 3 * 60 * 60,
            description: `Go through the tickets on the board and create the test scenario from the HYD ticket`,
            startDate: '2025-12-15',
            endDate: '2025-12-19',
            project: 'Stax Payments',
            category: 'QA'
        },
        {
            status: 'PENDING',
            assignedTo: 2215,
            taskName: 'QA-2865',
            estimatedHours: 4 * 60 * 60,
            description: `Refactor displaySurchargingOnBusinessInfo.cy.js `,
            startDate: '2025-12-17',
            endDate: '2025-12-19',
            project: 'Stax Payments',
            category: 'QA'
        },
        {
            status: 'PENDING',
            assignedTo: 2215,
            taskName: 'QA-2857',
            estimatedHours: 4 * 60 * 60,
            description: `Engine E2E Payout Cypress tests are getting skipped – analyze and fix skipped scenarios : `,
            startDate: '2025-12-16',
            endDate: '2025-12-19',
            project: 'Stax Payments',
            category: 'QA'
        },
        {
            status: 'PENDING',
            assignedTo: 2215,
            taskName: 'HYD-1818',
            estimatedHours: 4 * 60 * 60,
            description: `Olympus transactions with PREPAID method_type Error- Manual testing`,
            startDate: '2025-12-16',
            endDate: '2025-12-19',
            project: 'Stax Payments',
            category: 'QA'
        },
        {
            status: 'PENDING',
            assignedTo: 2215,
            taskName: 'HYD-1863',
            estimatedHours: 4 * 60 * 60,
            description: `PayPal - Update Mappings for ACH Returns-Manual Testing`,
            startDate: '2025-12-15',
            endDate: '2025-12-17',
            project: 'Stax Payments',
            category: 'QA'
        },
        ]

        let taskIdArray = [];
        for (const element of taskForWeeklySubmission) {
            let response = await addEmportalTask(request, element, authToken);
            taskIdArray.push(response.taskId);
        }

    });
});