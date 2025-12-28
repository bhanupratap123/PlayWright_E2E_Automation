import { expect } from '@playwright/test';

export async function loginFunction(request) {
  const url = `${process.env.emportalURL.replace(/\/$/, '')}/api/emportal/auth/signin`;
  const loginResponse = await request.post(url, {
    data: JSON.stringify({
      username: process.env.emailId,
      password: process.env.emailPassword
    }),
    headers: {
      'Content-Type': 'application/json'
    },
    ignoreHTTPSErrors: true
  });

  expect(loginResponse.ok()).toBeTruthy();

  const loginData = await loginResponse.json();
  const authToken = loginData.token;
  console.log('Login Data:', loginData);
  console.log('Auth Token:', authToken);

  return authToken;
}

export async function addEmportalTask(request, payload,authToken) {
  const url = `${process.env.emportalURL.replace(/\/$/, '')}/api/emportal/task/save`;
  const response = await request.post(url, {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${authToken}`
    },
    data: JSON.stringify(payload),
    ignoreHTTPSErrors: true
  });

  expect(response.status()).toBe(200);

  const responseBody = await response.json();
  return responseBody;
}