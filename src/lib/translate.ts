import json from "@/locales/en.json";

export default function translate(key: keyof typeof json) {
  return json[key];
}
