// plop-templates/component/stories.hbs
import type { Meta, StoryObj } from "@storybook/react";
import { LogoutButton } from "./LogoutButton";

const meta: Meta<typeof LogoutButton> = {
  component: LogoutButton,
  title: "Components/LogoutButton",
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof LogoutButton>;

export const Default: Story = {
  args: {
    // Add your default props here
  },
};
