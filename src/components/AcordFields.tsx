import { ENTITY_TYPES, GL_LIMIT_FIELDS, LOSS_LINES, LOSS_STATUS, STATES, YES_NO_QUESTIONS } from "@/lib/acord-fields";

// ACORD 125/126 intake fields. Every control is OPTIONAL and uncontrolled: the quote page reads them
// from the form element at submit time. Y/N are radio pairs or placeholder selects, never lone checkboxes.
const inputCls =
  "w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-slate-900 bg-white";
const lbl = "block text-sm font-medium text-slate-700 mb-1.5";

function Text({ name, label, type = "text", ...rest }: { name: string; label: string; type?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className={lbl}>{label}</label>
      <input id={name} type={type} name={name} className={inputCls} {...rest} />
    </div>
  );
}

function Area({ name, label, rows = 2, maxLength }: { name: string; label: string; rows?: number; maxLength?: number }) {
  return (
    <div className="sm:col-span-2">
      <label htmlFor={name} className={lbl}>{label}</label>
      <textarea id={name} name={name} rows={rows} maxLength={maxLength} className={inputCls}></textarea>
    </div>
  );
}

function Sel({ name, label, options }: { name: string; label: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={name} className={lbl}>{label}</label>
      <select id={name} name={name} defaultValue="" className={inputCls}>
        <option value="">Select...</option>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

const yn = ["Yes", "No"];
const box = "border border-slate-200 rounded-xl p-4";
const legend = "px-2 text-sm font-semibold text-slate-800";
const grid = "grid grid-cols-1 sm:grid-cols-2 gap-5";

export default function AcordFields() {
  return (
    <div className="space-y-4 pt-6 mt-6 border-t border-slate-100">
      <h3 className="text-lg font-bold text-slate-900">Additional underwriting details (optional)</h3>
      <p className="text-sm text-slate-500">The more you tell us now, the faster we can finish your application. Skip anything you do not have handy.</p>

      <fieldset className={box}>
        <legend className={legend}>Business</legend>
        <div className={grid}>
          <Text name="fein" label="FEIN (Federal Tax ID)" placeholder="12-3456789" />
          <Sel name="entityType" label="Business entity type" options={ENTITY_TYPES} />
          <Text name="entityTypeOther" label="If other, describe" />
          <Text name="dba" label="DBA / trade name (if any)" />
          <Text name="yearsInBusiness" label="Years in business" type="number" min={0} />
          <Text name="annualRevenue" label="Annual revenue, exact (dollars)" type="number" min={0} />
          <Text name="fullTimeEmployees" label="Full-time employees" type="number" min={0} />
          <Text name="partTimeEmployees" label="Part-time employees" type="number" min={0} />
          <Text name="annualPayroll" label="Annual payroll (dollars)" type="number" min={0} />
          <Text name="desiredEffectiveDate" label="Desired policy effective date" type="date" />
          <Area name="businessDescription" label="Describe your operations" />
        </div>
      </fieldset>

      <fieldset className={box}>
        <legend className={legend}>Location and mailing address</legend>
        <div className={grid}>
          <Text name="physicalCity" label="Physical city" />
          <Sel name="physicalState" label="Physical state" options={STATES} />
          <Text name="physicalZip" label="Physical ZIP code" inputMode="numeric" />
          <Text name="physicalCounty" label="County of physical address" />
          <Sel name="premisesCityLimits" label="Premises location" options={["Inside City Limits", "Outside City Limits"]} />
          <Sel name="premisesInterest" label="Do you own or rent the premises?" options={["Owner", "Tenant"]} />
          <Sel name="mailingSameAsPhysical" label="Is your mailing address the same as the physical address?" options={yn} />
          <Text name="mailingAddress" label="Mailing street address (if different)" />
          <Text name="mailingCity" label="Mailing city" />
          <Sel name="mailingState" label="Mailing state" options={STATES} />
          <Text name="mailingZip" label="Mailing ZIP code" inputMode="numeric" />
        </div>
      </fieldset>

      <fieldset className={box}>
        <legend className={legend}>General liability limits requested</legend>
        <div className={grid}>
          {GL_LIMIT_FIELDS.map((f) => <Sel key={f.name} name={f.name} label={f.label} options={f.options} />)}
          <Sel name="glTrigger" label="Coverage trigger" options={["Occurrence", "Claims Made"]} />
        </div>
      </fieldset>

      <fieldset className={box}>
        <legend className={legend}>Current insurance</legend>
        <div className={grid}>
          <Text name="currentCarrierName" label="Current carrier name" />
        </div>
      </fieldset>

      <fieldset className={box}>
        <legend className={legend}>Loss history, last 3 years</legend>
        <div className={grid}>
          <Sel name="lossesLast3Years" label="Any claims or losses in the last 3 years?" options={yn} />
          <Text name="lossCount" label="Number of losses" type="number" min={0} />
          <Text name="lossDate" label="Loss: date of occurrence (most recent)" type="date" />
          <Sel name="lossLineOfBusiness" label="Loss: line of business" options={LOSS_LINES} />
          <Text name="lossAmountPaid" label="Loss: amount paid (dollars)" inputMode="decimal" />
          <Text name="lossAmountReserved" label="Loss: amount reserved (dollars)" inputMode="decimal" />
          <Sel name="lossHistoryStatus" label="Loss: status" options={LOSS_STATUS} />
          <Area name="lossDescription" label="Loss: description" maxLength={136} />
          <Area name="lossAdditional" label="Any additional losses (date, line, amounts, status)" />
        </div>
      </fieldset>

      <fieldset className={box}>
        <legend className={legend}>Certificate holder and additional insured</legend>
        <div className={grid}>
          <Text name="certificateHolderName" label="Certificate holder name" />
          <Text name="additionalInsuredName" label="Additional insured name (if any)" />
          <Area name="certificateHolderAddress" label="Certificate holder address" />
        </div>
      </fieldset>

      <fieldset className={box}>
        <legend className={legend}>Subcontractors</legend>
        <div className={grid}>
          <Sel name="usesSubcontractors" label="Do you use subcontractors or independent contractors?" options={yn} />
          <Text name="percentSubcontracted" label="Percent of work subcontracted" type="number" min={0} max={100} />
          <Text name="subcontractorCost" label="Annual cost of subcontracted work (dollars)" type="number" min={0} />
          <Sel name="subsProvideCOI" label="Do your subcontractors provide certificates of insurance?" options={yn} />
        </div>
      </fieldset>

      <details className={box}>
        <summary className="cursor-pointer text-sm font-semibold text-slate-800">General underwriting questions ({YES_NO_QUESTIONS.length}, optional)</summary>
        <div className="mt-4 space-y-4">
          {YES_NO_QUESTIONS.map((q) => (
            <fieldset key={q.key} className="border-b border-slate-100 pb-3">
              <legend className="text-sm text-slate-700 mb-1">{q.label}</legend>
              <div className="flex gap-6 text-sm text-slate-700">
                <label className="flex items-center gap-2"><input type="radio" name={`yn_${q.key}`} value="Yes" className="h-4 w-4" /> Yes</label>
                <label className="flex items-center gap-2"><input type="radio" name={`yn_${q.key}`} value="No" className="h-4 w-4" /> No</label>
              </div>
              {q.explain && (
                <textarea name={`ynExplain_${q.key}`} rows={2} maxLength={136} placeholder="If yes, please explain" aria-label={`${q.label} - explanation`} className={inputCls + " mt-2"}></textarea>
              )}
            </fieldset>
          ))}
        </div>
      </details>
    </div>
  );
}
