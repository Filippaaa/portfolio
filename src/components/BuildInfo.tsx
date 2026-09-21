import * as Phosphor from '@phosphor-icons/react'

type BuildInfoProps = {
  open: boolean
  setOpen: (open: boolean) => void
}

function BuildInfo({ open, setOpen }: BuildInfoProps) {
  return (
    <div className="fixed right-5 bottom-5 flex flex-col items-end">
      <div
        className={`mb-2 w-[300px] text-right overflow-hidden text-sm transition-all duration-300 ease-in-out ${open ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
          }`}
      >
        <span className="text-[14px]">
          Built with React · TypeScript · Tailwind CSS · Vite · Figma · VS Code · Inter · Phosphor Icons · Git · GitHub
           · {" "}
          <a
            href="https://thenounproject.com/icon/internal-link-4974676/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Internal Link Icon
          </a>{" "}
          by Daniel T, from{" "}
          <a
            href="https://thenounproject.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Noun Project
          </a> {" "}
          (
          <a
            href="https://creativecommons.org/licenses/by/3.0/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CC BY 3.0
          </a>
          )
        </span>
      </div>

      <button
        className="flex items-center justify-center"
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Hide tools used' : 'Show tools used'}
      >
        {open ? (
          <Phosphor.Minus size={16} />
        ) : (
          <Phosphor.Plus size={16} />
        )}
      </button>
    </div>
  )
}

export default BuildInfo