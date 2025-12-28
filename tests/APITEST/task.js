 const taskPayload = {
    status: 'PENDING',
    assignedTo: 2215,
    taskName: 'StandUp calls and Estimates',
    estimatedHours: 36000,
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
  };

  module.exports = { taskPayload };