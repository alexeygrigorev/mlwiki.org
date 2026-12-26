import {examples} from "./linear-algebra-examples.js";

const format = value => {
  if (typeof value !== "number") return value;
  if (Math.abs(value) < 1e-10) return "0";
  return String(Number(value.toPrecision(7)));
};

function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function table(label, rows, highlight) {
  const grid = element("table");
  grid.setAttribute("aria-label", label);
  const body = element("tbody");
  for (const [i, row] of rows.entries()) {
    const line = element("tr");
    row.forEach((value, j) => {
      const cell = element("td", format(value));
      if (highlight?.(i, j)) cell.className = "la-highlight";
      line.append(cell);
    });
    body.append(line);
  }
  grid.append(body);
  return grid;
}

function control({label, value, options, range, step = 1}) {
  const group = element("label", label);
  if (options) {
    const select = element("select");
    options.forEach((name, i) => {
      const option = element("option", name);
      option.value = i;
      select.append(option);
    });
    select.value = value;
    group.append(select);
    return {node: group, read: () => Number(select.value)};
  }
  if (Array.isArray(value)) {
    const rows = Array.isArray(value[0]) ? value : [value];
    const grid = table(label, rows.map(row => row.map(() => "")));
    const fields = element("fieldset");
    fields.append(element("legend", label), grid);
    const inputs = rows.map((row, i) => row.map((number, j) => {
      const input = numeric(number);
      input.setAttribute("aria-label", Array.isArray(value[0]) ?
        `${label}, row ${i + 1}, column ${j + 1}` : `${label}, entry ${j + 1}`);
      grid.rows[i].cells[j].append(input);
      return input;
    }));
    return {node: fields, read: () => {
      const values = inputs.map(row => row.map(readNumber));
      return Array.isArray(value[0]) ? values : values[0];
    }};
  }
  const input = numeric(value);
  if (range) {
    input.type = "range";
    [input.min, input.max] = range;
    input.step = step;
    input.value = value;
    const position = element("output", format(value));
    input.addEventListener("input", () => { position.value = format(input.valueAsNumber); });
    group.append(input, position);
  } else {
    group.append(input);
  }
  return {node: group, read: () => readNumber(input)};
}

function numeric(value) {
  const input = element("input");
  input.type = "number";
  input.min = -10000;
  input.max = 10000;
  input.step = "any";
  input.value = value;
  return input;
}

function readNumber(input) {
  if (!Number.isFinite(input.valueAsNumber) || !input.validity.valid) {
    throw new Error("Enter a number from −10,000 to 10,000 in each editable cell.");
  }
  return input.valueAsNumber;
}

function mount(root, example) {
  const controls = root.querySelector("[data-la-controls]");
  const result = root.querySelector(".la-result");
  const error = root.querySelector(".la-error");
  let fields;
  const update = () => {
    try {
      const outputs = example.calculate(...fields.map(field => field.read()));
      result.replaceChildren(...outputs.map(output => {
        if (typeof output === "string") return element("p", output);
        const [label, rows, highlight] = output;
        if (!Array.isArray(rows)) return element("p", `${label} = ${format(rows)}`);
        const group = element("div");
        const heading = element("p", label);
        heading.className = "la-table-heading";
        group.append(heading, table(label, rows, highlight));
        return group;
      }));
      error.textContent = "";
    } catch (problem) {
      result.replaceChildren();
      error.textContent = problem.message;
    }
  };
  const reset = () => {
    fields = example.fields.map(control);
    const button = element("button", "Reset example");
    button.type = "button";
    button.addEventListener("click", () => {
      reset();
      controls.querySelector("button").focus();
    });
    const row = element("div");
    row.className = "la-controls";
    row.append(...fields.map(field => field.node));
    controls.replaceChildren(row, button);
    update();
  };
  root.querySelector("h2").after(element("p", example.instruction));
  controls.addEventListener("input", update);
  reset();
}

document.querySelectorAll("[data-linear-algebra]").forEach(root => {
  mount(root, examples[root.dataset.linearAlgebra]);
});
