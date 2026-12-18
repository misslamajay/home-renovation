// All X coordinates are measured from the outer face of the red door.
export const redDepth=250
export const shaftX=redDepth/2
export const blueWidth=535
export const cornerX=redDepth+blueWidth
export const cornerWidth=1415-cornerX
export const leftLeafWidth=cornerWidth-280-30-4

// Right end, Y increases toward the closed door.
export const hairDepth=120
export const hairBack=1375-20-hairDepth
export const hairAxis=hairBack+hairDepth/2
// Equal 20 mm allowances at the door and rear keep both axes centered.
export const hairOuter=hairDepth+40
export const hairStart=1375-hairOuter
export const rightWidth=hairStart-800
