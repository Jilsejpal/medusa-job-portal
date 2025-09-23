import DateRange from '@/blocks/Form/DateRange'
import { Checkbox } from './Checkbox'
import { CommaSeperated } from './CommaSeperated'
import { Country } from './Country'
import { Date } from './Date'
import { Email } from './Email'
import FieldArray from './FieldArray'
import FieldObject from './FieldObject'
import { Message } from './Message'
import { Number } from './Number'
import { Radio } from './Radio'
import { Select } from './Select'
import { State } from './State'
import { Text } from './Text'
import { Textarea } from './Textarea'
import Upload from './Upload'
import ListEntries from './ListEntries'
import NestedSelect from './NestedSelect'
import RichText from './RichText'

export const getUiFields = {
  checkbox: Checkbox,
  country: Country,
  email: Email,
  message: Message,
  number: Number,
  select: Select,
  state: State,
  text: Text,
  textarea: Textarea,
  radio: Radio,
  date: Date,
  commaseperated: CommaSeperated,
  fieldArray: FieldArray,
  fieldObject: FieldObject,
  dateRange: DateRange,
  upload: Upload,
  listEntries: ListEntries,
  nestedSelect: NestedSelect,
  richText: RichText,
}
