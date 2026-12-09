/*
Copyright (c) 2026 Twin Lakes Web Co. LLC. All rights reserved.
Preview prepared for Rough & Nolin Lake Services LLC. Not licensed for use, copying,
or deployment without a signed agreement with Twin Lakes Web Co. LLC.
https://www.twinlakesweb.com
SPDX-License-Identifier: LicenseRef-TwinLakesWeb-Proprietary
*/

const consultation = document.querySelector('#consultation');
const lake = consultation.elements.lake;
const requestedLake = new URLSearchParams(window.location.search).get('lake');

if (Array.from(lake.options).some((option) => option.value === requestedLake)) {
  lake.value = requestedLake;
}

consultation.addEventListener('submit', (event) => {
  event.preventDefault();
  document.querySelector('#form-status').textContent =
    'Preview complete. Your sample request and photos were not sent or saved.';
});

// Keep the form disabled until preview-only submission handling is ready.
consultation.querySelector('fieldset').disabled = false;
