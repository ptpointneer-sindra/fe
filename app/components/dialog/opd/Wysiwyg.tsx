import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Underline from "@tiptap/extension-underline"
import { Button } from "~/components/ui/button"
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  List,
  ListOrdered,
  Heading1,
} from "lucide-react"

interface WysiwygProps {
  value: string
  onChange: (value: string) => void
}

export default function Wysiwyg({ value, onChange }: WysiwygProps) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3] },
      }),
      Underline,
    ],
    content: value,
    onUpdate({ editor }) {
      onChange(editor.getHTML())
    },
    editorProps: {
      attributes: {
        class:
          "prose prose-sm max-w-none min-h-[150px] focus:outline-none text-gray-800 p-3",
      },
    },
  })

  if (!editor) return null

  const buttonClass =
    "px-2 py-1 text-sm border rounded-md bg-white hover:bg-gray-100"

  return (
    <div className="border rounded-lg tiptap">
      {/* Toolbar */}
      <div className="flex gap-2 border-b p-2 bg-gray-50">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className={buttonClass}
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          <Bold size={16} />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          className={buttonClass}
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          <Italic size={16} />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          className={buttonClass}
          onClick={() => editor.chain().focus().toggleUnderline().run()}
        >
          <UnderlineIcon size={16} />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          className={buttonClass}
          onClick={() => editor.chain().focus().toggleBulletList().run()}
        >
          <List size={16} />
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          className={buttonClass}
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered size={16} />
        </Button>
      </div>

      {/* Editor area */}
      <EditorContent editor={editor} />
    </div>
  )
}
