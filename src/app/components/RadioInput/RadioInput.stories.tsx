// plop-templates/component/stories.hbs
import type { Meta, StoryObj } from '@storybook/react'
import { RadioInput } from './RadioInput'

const meta: Meta<typeof RadioInput> = {
  component: RadioInput,
  title: 'Components/RadioInput',
  tags: ['autodocs'],
  }

  export default meta
  type Story = StoryObj<typeof RadioInput>

    export const Default: Story = {
    args: {
    // Add your default props here
    },
    }