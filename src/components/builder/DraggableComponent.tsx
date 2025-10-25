import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ComponentData } from '../../contexts/BuilderContext';
import { renderComponent } from './BuilderComponents';
import { GripVertical, Trash2, CreditCard as Edit, Maximize2 } from 'lucide-react';

interface DraggableComponentProps {
  component: ComponentData;
  isSelected: boolean;
  onSelect: () => void;
  onDelete: () => void;
  onResize?: (width: number, height: number) => void;
}

const DraggableComponent: React.FC<DraggableComponentProps> = ({
  component,
  isSelected,
  onSelect,
  onDelete,
  onResize = () => {}
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: component.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const currentWidth = component.style?.width ? parseInt(component.style.width) : 800;
  const currentHeight = component.style?.height ? parseInt(component.style.height) : 200;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`relative group cursor-pointer ${isDragging ? 'opacity-50' : ''} ${
        isSelected ? 'ring-2 ring-blue-500' : ''
      } hover:ring-1 hover:ring-blue-300 transition-all`}
      onClick={onSelect}
    >
      <div className="relative border border-transparent hover:border-blue-200 transition-colors rounded-lg overflow-hidden">
        <div className="w-full">
          {renderComponent(component)}
        </div>
        
        <div className={`absolute inset-0 bg-blue-500 bg-opacity-5 ${
          isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        } transition-opacity pointer-events-none`}>
          <div className="absolute top-2 left-2 flex items-center space-x-1">
            <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded shadow-sm">
              {component.type}
            </span>
          </div>
          
          <div className="absolute top-2 right-2 flex items-center space-x-1 pointer-events-auto">
            <button
              {...attributes}
              {...listeners}
              className="bg-white p-1 rounded shadow hover:bg-gray-50 cursor-grab active:cursor-grabbing"
              title="Drag to reorder"
            >
              <GripVertical className="w-4 h-4 text-gray-600" />
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect();
              }}
              className="bg-white p-1 rounded shadow hover:bg-blue-50"
              title="Edit properties"
            >
              <Edit className="w-4 h-4 text-gray-600" />
            </button>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (window.confirm('Are you sure you want to delete this component?')) {
                  onDelete();
                }
              }}
              className="bg-white p-1 rounded shadow hover:bg-red-50"
              title="Delete component"
            >
              <Trash2 className="w-4 h-4 text-red-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DraggableComponent;