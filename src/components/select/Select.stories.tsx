import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";
import { useEffect, useState } from "react";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./Select";

const meta = {
  title: "Components/Select",
  component: Select,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof Select>;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    disabled: false,
    onValueChange: fn(),
  },
  render: args => (
    <Select {...args}>
      <SelectTrigger aria-label="Item" className="mtx-w-96">
        <SelectValue placeholder="Select an item" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="1">Item 1</SelectItem>
        <SelectItem value="2">Item 2</SelectItem>
        <SelectItem value="3">Item 3</SelectItem>
      </SelectContent>
    </Select>
  ),
};

export const LoadError: Story = {
  args: { defaultValue: "1", onValueChange: fn() },
  parameters: { docs: { description: { story: "Use the refresh icon in the field to reload the options and keep the selected item." } } },
  render: function Render(args) {
    const [status, setStatus] = useState<"failed" | "retrying" | "loaded">("failed");
    const loading = status === "retrying";
    const loaded = status === "loaded";

    useEffect(() => {
      if (!loading) return;

      const timeout = setTimeout(() => setStatus("loaded"), 3000);
      return () => clearTimeout(timeout);
    }, [loading]);

    return (
      <Select {...args}>
        <SelectTrigger
          aria-label="Item"
          className="mtx-w-96"
          loading={loading}
          loadError={!loaded}
          onRetry={() => setStatus("retrying")}
          loadErrorText="Could not refresh items."
        >
          <SelectValue placeholder="Select an item" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="1">Item 1</SelectItem>
          {loaded && <SelectItem value="2">Item 2</SelectItem>}
        </SelectContent>
      </Select>
    );
  },
};

export default meta;
