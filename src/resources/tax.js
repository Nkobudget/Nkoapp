// Film Taxes & Incentives (Industry Resources → Tax & Incentives).
// General guidance only. Rates and rules change, so most rows say "Confirm current rate".
// status: 'in-force' shows "In force"; 'confirm' shows "Confirm with adviser".
export const TAX_KINDS = ['All', 'Tax', 'Incentive', 'Permit', 'Duty'];

export const TAX_COUNTRIES = [
  {
    id: 'nigeria',
    name: 'Nigeria',
    summary:
      'Key taxes, permits and incentives that affect production budgets in Nigeria. Rates and rules change, so confirm with a tax adviser before budgeting.',
    authority: 'Nigeria Revenue Service (formerly FIRS)',
    items: [
      {
        id: 'ng-vat', kind: 'Tax', status: 'in-force', title: 'Value Added Tax (VAT)',
        about: 'Charged on most goods and services bought for the production, including equipment hire and services.',
        appliesTo: 'Vendor invoices; VAT-registered production companies',
        rate: '7.5% standard rate',
        note: 'Keep VAT separate in your budget. NKÒ budgets already do this.',
      },
      {
        id: 'ng-wht', kind: 'Tax', status: 'confirm', title: 'Withholding Tax (WHT)',
        about: 'Deducted at source from payments to vendors, contractors and some crew, then remitted to the tax authority.',
        appliesTo: 'Payments to suppliers, contractors and professionals',
        rate: 'Confirm current rate',
        note: 'Rates differ by payment type and recipient, so confirm before contracting.',
      },
      {
        id: 'ng-paye', kind: 'Tax', status: 'confirm', title: 'Pay As You Earn (PAYE)',
        about: 'Income tax deducted from employees’ pay and remitted to the relevant state tax authority.',
        appliesTo: 'Employed crew and staff',
        rate: 'Confirm current rate',
        note: 'Progressive rates; the state of residence determines where it is paid.',
      },
      {
        id: 'ng-permits', kind: 'Permit', status: 'confirm', title: 'Filming permits',
        about: 'Location, state and agency permits may be required depending on where and what you shoot.',
        appliesTo: 'Public locations, government sites, aerial filming',
        rate: 'Confirm current rate',
        note: 'Fees and processing times vary by state and agency.',
      },
      {
        id: 'ng-import', kind: 'Duty', status: 'confirm', title: 'Import duties',
        about: 'Customs duties and levies may apply to equipment brought into Nigeria; temporary import arrangements may be available.',
        appliesTo: 'Imported cameras, lighting and other equipment',
        rate: 'Confirm current rate',
      },
      {
        id: 'ng-edti', kind: 'Incentive', status: 'confirm', title: 'Economic Development Tax Incentive (EDTI)',
        about: 'Nigeria’s incentive for qualifying priority sectors, introduced to replace the Pioneer Status regime.',
        appliesTo: 'Qualifying companies and investments',
        rate: 'Confirm current rate',
        note: 'Eligibility for film production is not guaranteed, so confirm sector qualification and conditions.',
      },
    ],
  },
  {
    id: 'ghana',
    name: 'Ghana',
    summary:
      'Key taxes, permits and incentives that affect production budgets in Ghana. Rates and rules change, so confirm with a tax adviser before budgeting.',
    authority: 'Ghana Revenue Authority (GRA)',
    items: [
      {
        id: 'gh-vat', kind: 'Tax', status: 'confirm', title: 'Value Added Tax (VAT) and levies',
        about: 'Charged on most goods and services bought for the production, with national levies applied alongside VAT.',
        appliesTo: 'Vendor invoices; VAT-registered production companies',
        rate: 'Confirm current rate',
        note: 'Ghana’s VAT and levy structure has been under reform, so confirm the combined rate before budgeting.',
      },
      {
        id: 'gh-wht', kind: 'Tax', status: 'confirm', title: 'Withholding Tax (WHT)',
        about: 'Deducted at source from payments to suppliers, contractors and some crew, then paid to the GRA.',
        appliesTo: 'Payments to suppliers, contractors and professionals',
        rate: 'Confirm current rate',
        note: 'Rates differ by payment type and whether the recipient is resident, so confirm before contracting.',
      },
      {
        id: 'gh-paye', kind: 'Tax', status: 'confirm', title: 'Pay As You Earn (PAYE)',
        about: 'Income tax deducted from employees’ pay and remitted to the GRA.',
        appliesTo: 'Employed crew and staff',
        rate: 'Confirm current rate',
        note: 'Progressive rates; social security contributions may also apply.',
      },
      {
        id: 'gh-permits', kind: 'Permit', status: 'confirm', title: 'Filming permits',
        about: 'Film, location and local authority permits may be required depending on where and what you shoot.',
        appliesTo: 'Public locations, government sites, aerial filming',
        rate: 'Confirm current rate',
        note: 'Foreign productions should confirm permit requirements before travel.',
      },
      {
        id: 'gh-import', kind: 'Duty', status: 'confirm', title: 'Import duties',
        about: 'Customs duties and levies may apply to equipment brought into Ghana; temporary import arrangements may be available.',
        appliesTo: 'Imported cameras, lighting and other equipment',
        rate: 'Confirm current rate',
      },
      {
        id: 'gh-rebate', kind: 'Incentive', status: 'confirm', title: 'Ghana 20% production rebate',
        about: 'A rebate on qualifying production spend in Ghana.',
        appliesTo: 'Qualifying productions and spend in Ghana',
        rate: '20% of qualifying spend (confirm)',
        note: 'Confirm the scheme is open, who runs it, what spend qualifies and how to claim.',
      },
    ],
  },
];
