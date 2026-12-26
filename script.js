
const input = document.getElementById("cin-input");
const button = document.getElementById("check-button");
const results = document.getElementById("results");

const stateCodes = {
  AN: "Andaman and Nicobar Islands",
  AP: "Andhra Pradesh",
  AR: "Arunachal Pradesh",
  AS: "Assam",
  BR: "Bihar",
  CG: "Chhattisgarh",
  CH: "Chandigarh",
  DD: "Daman and Diu",
  DL: "Delhi",
  GA: "Goa",
  GJ: "Gujarat",
  HR: "Haryana",
  HP: "Himachal Pradesh",
  JK: "Jammu and Kashmir",
  JH: "Jharkhand",
  KA: "Karnataka",
  KL: "Kerala",
  LD: "Lakshadweep",
  MP: "Madhya Pradesh",
  MH: "Maharashtra",
  MN: "Manipur",
  ML: "Meghalaya",
  MZ: "Mizoram",
  NL: "Nagaland",
  OD: "Odisha",
  PB: "Punjab",
  PY: "Puducherry",
  RJ: "Rajasthan",
  SK: "Sikkim",
  TN: "Tamil Nadu",
  TS: "Telangana",
  TR: "Tripura",
  UK: "Uttarakhand",
  UP: "Uttar Pradesh",
  WB: "West Bengal",
  DH: "Dadra and Nagar Haveli"
};

const companyTypes = {
  PTC: "Private Limited Company",
  PLC: "Public Limited Company",
  OPC: "One Person Company",
  NPL: "Section 8 / non-profit company",
  GOI: "Union Government Company",
  SGC: "State Government Company",
  FLC: "Public Limited Foreign Company",
  FTC: "Private Limited Foreign Company",
  GAP: "Guarantee and Association Public",
  GAT: "Guarantee and Association Private",
  ULL: "Public Unlimited Liability Company",
  ULT: "Private Unlimited Liability Company"
};

function checkNumber(value) {
  const number = value.trim().toUpperCase();

  if (number === "") {
    return {
      valid: false,
      message: "The entry is empty."
    };
  }

  // CIN validation
  if (number.length === 21) {
    if (!/^[LU]/.test(number)) {
      return {
        valid: false,
        message: "CIN must start with L or U."
      };
    }

    if (!/^[LU]\d{5}[A-Z]{2}\d{4}[A-Z]{3}\d{6}$/.test(number)) {
      return {
        valid: false,
        message: "CIN has an invalid character or field format."
      };
    }

    const stateCode = number.slice(6, 8);

    if (!stateCodes[stateCode]) {
      return {
        valid: false,
        message: "Unknown state code: " + stateCode
      };
    }

    const year = Number(number.slice(8, 12));
    const currentYear = new Date().getFullYear();

    if (year < 1857 || year > currentYear) {
      return {
        valid: false,
        message: "The incorporation year is outside the accepted range."
      };
    }

    const typeCode = number.slice(12, 15);

    if (!companyTypes[typeCode]) {
      return {
        valid: false,
        message: "Unsupported company-type code: " + typeCode
      };
    }

    const listing = number[0] === "L"
      ? "Listed indicator (L)"
      : "Unlisted indicator (U)";

    return {
      valid: true,
      kind: "Company",
      listing: listing,
      industryCode: number.slice(1, 6),
      stateCode: stateCode,
      stateName: stateCodes[stateCode],
      year: year,
      typeCode: typeCode,
      companyType: companyTypes[typeCode],
      registrationNumber: number.slice(15, 21),
      message: "Format checks passed; official records not verified."
    };
  }

  // Basic LLPIN format validation
  if (/^[A-Z]{3}-\d{4}$/.test(number)) {
    return {
      valid: true,
      kind: "LLP",
      message: "Format checks passed; official records not verified."
    };
  }

  return {
    valid: false,
    message: "Expected a 21-character CIN or an LLPIN such as AAA-1234."
  };
}

button.addEventListener("click", function () {
  const lines = input.value.split(/\r?\n/);

  results.replaceChildren();

  const entries = lines.filter(line => line.trim() !== "");

  if (entries.length === 0) {
    results.textContent = "Please enter at least one CIN or LLPIN.";
    return;
  }

  entries.forEach(function (entry) {
    const result = checkNumber(entry);

    const card = document.createElement("section");
    card.className = result.valid ? "result-valid" : "result-invalid";
    const heading = document.createElement("h3");
    const status = document.createElement("p");
    const details = document.createElement("p");

    heading.textContent = entry.trim();

    status.textContent = result.valid
      ? "Format checks passed"
      : "Invalid: " + result.message;

    if (result.valid && result.kind === "Company") {
      details.textContent =
        result.kind + " | " +
        result.listing + " | " +
        "State: " + result.stateName +
        " (" + result.stateCode + ") | " +
        "Year: " + result.year + " | " +
        result.companyType + " (" + result.typeCode + ") | " +
        "Industry: " + result.industryCode + " | " +
        "Registration number: " + result.registrationNumber +
        ". " + result.message;
    } else {
      details.textContent = result.valid
        ? result.kind + ". " + result.message
        : "";
    }

    card.style.border = "1px solid #d9e2dc";
    card.style.borderRadius = "8px";
    card.style.padding = "12px";
    card.style.marginTop = "12px";

    card.append(heading, status, details);
    results.appendChild(card);
  });
});

