import { FileNode } from '../types/files-system';

export const fileData: FileNode = {
  id: 'root',
  name: 'Root',
  type: 'folder',
  children: [
    {
      id: '1',
      name: 'Documents',
      type: 'folder',
      children: [
        {
          id: '2',
          name: 'Work',
          type: 'folder',
          children: [
            {
              id: '3',
              name: 'Project A',
              type: 'folder',
              children: [],
            },
            {
              id: '4',
              name: 'Report.docx',
              type: 'file',
            },
            {
              id: '5',
              name: 'Design.png',
              type: 'file',
            },
          ],
        },
        {
          id: '6',
          name: 'Personal',
          type: 'folder',
          children: [],
        },
      ],
    },
    {
      id: '7',
      name: 'Photos',
      type: 'folder',
      children: [],
    },
    {
      id: '8',
      name: 'Music',
      type: 'folder',
      children: [],
    },
  ],
};