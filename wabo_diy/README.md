# WABO DIY - AFH Permit Application Assistant

A comprehensive Next.js application designed to guide investors through **Phase 1: WABO-Ready Building Compliance** for Adult Family Home (AFH) permit applications in Longview, Washington.

## Overview

This application provides a complete toolkit for converting a residential property into a code-compliant 6-bed Adult Family Home, focusing specifically on the building construction and permit requirements (Phase 1). The application is designed for DIY investors who want to prepare a property for lease to an AFH provider.

## Features

### 📐 Construction Blueprint
Detailed specifications and construction requirements for:
- Structural modifications (6th bedroom partition)
- ADA accessibility (ramp construction)
- Life safety systems (interconnected alarms)
- Plumbing and sanitation requirements
- Egress window compliance

### 📋 Step-by-Step Guide
Complete implementation timeline with:
- 5 major construction steps
- Duration estimates for each step
- Cost breakdowns
- Detailed action items
- Critical compliance guidelines

### ♿ Ramp Calculator
Interactive tool to calculate:
- ADA-compliant ramp dimensions
- Required landing sizes
- Total footprint calculations
- Construction specifications

### ✅ Compliance Checklist
Interactive pre-inspection checklist covering:
- Life safety & fire requirements
- Egress & window compliance
- Accessibility & bathroom standards
- Administrative requirements

### 📞 Contact Information
Complete directory of:
- Longview city officials
- Permit center details
- Inspection scheduling
- Top 10 professional scripts for city visits

### 💰 Cost Estimator
Detailed cost breakdown:
- Category-by-category estimates
- Timeline for each expense
- DIY cost-saving tips
- Total budget range: $5,800 - $7,700

### 📄 Permit Documents
Ready-to-use templates:
- Scope of Work document
- Cover Letter template
- WABO Checklist reference
- Final submittal checklist

### 📝 Landlord Work Letter
Formal construction blueprint for:
- Lease agreements
- Phase 1 completion certificate
- Tenant responsibility handoff
- 10-year lease strategy

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Basic understanding of Next.js (optional, for customization)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
wabo_diy/
├── app/
│   ├── blueprint/          # Construction specifications
│   ├── checklist/          # Interactive compliance checklist
│   ├── contacts/           # City contact information
│   ├── cost-estimator/     # Cost breakdown and estimates
│   ├── documents/          # Permit document templates
│   ├── guide/              # Step-by-step implementation guide
│   ├── ramp-calculator/    # ADA ramp calculation tool
│   ├── work-letter/        # Landlord work letter template
│   ├── layout.tsx          # Root layout with navigation
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   └── Navigation.tsx      # Site navigation component
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## Phase 1 Overview

**Objective:** Pass the City of Longview Building Inspection and obtain signed AFH Local Building Inspection Checklist (DSHS Form 15-604).

**Estimated Duration:** 6-10 weeks  
**Estimated Budget:** $5,800 - $7,700 (DIY with professional materials)

### Key Requirements

1. **Structural:** Create 6th bedroom via partition wall
2. **Accessibility:** Install 1:12 slope ADA ramp
3. **Life Safety:** Install 10 interconnected smoke/CO alarms
4. **Plumbing:** Install grab bars and calibrate water temperature
5. **Egress:** Verify all windows meet 5.7 sq ft opening requirement

## Important Notes

- This application focuses on **Phase 1 (WABO Building Compliance)** only
- **Phase 2 (DSHS Licensing)** is the responsibility of the incoming provider
- All costs and timelines are estimates based on 2026 data
- Always verify current code requirements with City of Longview officials
- Professional electrical work may be required by local code

## Resources

- **City of Longview Permit Center:** 1525 Broadway Street, Longview, WA 98632
- **Phone:** 360-442-5086
- **Inspection Line:** 360-442-5090
- **Hours:** Monday-Thursday, 7:00 AM - 6:00 PM (Closed Fridays)

## License

This project is provided as-is for educational and reference purposes. Always consult with licensed professionals and city officials for actual permit applications.

## Support

For questions about building codes and permit requirements, contact:
- City of Longview Community Development Department: 360-442-5086
- Building Inspectors: Available 8:00-8:30 AM, 1:00-1:30 PM, 4:30-5:00 PM

---

**Built for DIY investors preparing properties for AFH lease opportunities in Longview, Washington.**


