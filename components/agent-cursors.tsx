import { MousePointer2, Plus } from 'lucide-react'

export function AgentCursors() {
  return <div className="agent-stage" aria-hidden="true">
    <div className="agent-cross cross-one"><Plus /></div>
    <div className="agent-cross cross-two"><Plus /></div>
    <div className="agent-cross cross-three"><Plus /></div>
    <div className="agent-selection selection-one"><span>BUILDING</span></div>
    <div className="agent-selection selection-two"><span>EXPLORING</span></div>
    <div className="agent-cursor cursor-one"><MousePointer2 fill="currentColor" /><span>ideas</span></div>
    <div className="agent-cursor cursor-two"><MousePointer2 fill="currentColor" /><span>create</span></div>
    <div className="agent-cursor cursor-three"><MousePointer2 fill="currentColor" /><span>learn</span></div>
    <span className="agent-ibeam ibeam-one">I</span><span className="agent-ibeam ibeam-two">I</span>
  </div>
}
