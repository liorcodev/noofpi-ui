import { mount } from "@vue/test-utils";
import { describe, expect, it } from "vitest";
import { NCodeBlock, NKbd } from "../src";

describe("NKbd", () => {
  it("splits a shortcut into keys and speaks the platform's names", () => {
    const mac = mount(NKbd, { props: { keys: "mod+shift+k", mac: true } });
    expect(mac.findAll(".n-kbd-key").map((key) => key.text())).toEqual([
      "⌘",
      "⇧",
      "K",
    ]);
    expect(mac.get(".n-kbd-label").text()).toBe("Command + Shift + K");

    const other = mount(NKbd, {
      props: { keys: ["mod", "Enter"], mac: false },
    });
    expect(other.findAll(".n-kbd-key").map((key) => key.text())).toEqual([
      "Ctrl",
      "↵",
    ]);
    expect(other.get(".n-kbd-label").text()).toBe("Control + Enter");
  });

  it("renders the slot as a single key", () => {
    const wrapper = mount(NKbd, { slots: { default: "Esc" } });
    expect(wrapper.findAll(".n-kbd-key")).toHaveLength(1);
    expect(wrapper.text()).toBe("Esc");
  });
});

describe("NCodeBlock", () => {
  it("formats `json` and colors its tokens", () => {
    const wrapper = mount(NCodeBlock, {
      props: { json: { id: 1, name: "Jo", ok: true, none: null } },
    });
    expect(wrapper.findAll(".n-code-line")).toHaveLength(6);
    const kinds = (type: string) =>
      wrapper.findAll(`[data-token="${type}"]`).map((token) => token.text());
    expect(kinds("key")).toEqual(['"id"', '"name"', '"ok"', '"none"']);
    expect(kinds("string")).toEqual(['"Jo"']);
    expect(kinds("number")).toEqual(["1"]);
    expect(kinds("boolean")).toEqual(["true"]);
    expect(kinds("null")).toEqual(["null"]);
  });

  it("colors TypeScript, including comments and templates that span lines", () => {
    const code = [
      "import { ref } from 'vue'; // load",
      "type User = { id: number };",
      "const user: User = await getUser(42, true);",
      "/* a",
      "   b */",
      "const text = `x",
      "y ${user}`;",
    ].join("\n");
    const wrapper = mount(NCodeBlock, { props: { code, language: "tsx" } });
    const kinds = (type: string) =>
      wrapper.findAll(`[data-token="${type}"]`).map((token) => token.text());
    expect(wrapper.findAll(".n-code-line")).toHaveLength(7);
    expect(kinds("keyword")).toEqual([
      "import",
      "from",
      "type",
      "const",
      "await",
      "const",
    ]);
    expect(kinds("type")).toEqual(["User", "number", "User"]);
    expect(kinds("function")).toEqual(["getUser"]);
    expect(kinds("number")).toEqual(["42"]);
    expect(kinds("boolean")).toEqual(["true"]);
    expect(kinds("comment")).toEqual(["// load", "/* a", "b */"]);
    expect(kinds("string")).toEqual(["'vue'", "`x", "y ${user}`"]);
  });

  it("colors Bash commands, flags, variables, strings and comments", () => {
    const code = [
      "# install",
      'NODE_ENV=production npm run build --silent -p "$PORT" | tee ${LOG}',
      "if [ -f x ]; then echo done; fi",
    ].join("\n");
    const wrapper = mount(NCodeBlock, { props: { code, language: "sh" } });
    const kinds = (type: string) =>
      wrapper.findAll(`[data-token="${type}"]`).map((token) => token.text());
    expect(kinds("comment")).toEqual(["# install"]);
    expect(kinds("variable")).toEqual(["NODE_ENV=", "${LOG}"]);
    expect(kinds("function")).toEqual(["npm", "tee", "echo"]);
    expect(kinds("flag")).toEqual(["--silent", "-p", "-f"]);
    expect(kinds("string")).toEqual(['"$PORT"']);
    expect(kinds("keyword")).toEqual(["if", "then", "done", "fi"]);
  });

  it("shows other languages as plain lines, with a header and line numbers", () => {
    const wrapper = mount(NCodeBlock, {
      props: { code: "a = 1\nb = 2\n", language: "py", lineNumbers: true },
    });
    expect(wrapper.find(".n-token").exists()).toBe(false);
    expect(wrapper.findAll(".n-code-line")).toHaveLength(2);
    expect(wrapper.get(".n-code-block-title").text()).toBe("py");
    expect(wrapper.attributes("data-line-numbers")).toBe("");
  });

  it("copies the whole text, and hides the button when not copyable", async () => {
    const wrapper = mount(NCodeBlock, { props: { code: "hello" } });
    expect(wrapper.find("button").exists()).toBe(true);
    expect(wrapper.getComponent({ name: "NCopyButton" }).props("text")).toBe(
      "hello",
    );
    await wrapper.setProps({ copyable: false });
    expect(wrapper.find("button").exists()).toBe(false);
  });
});
