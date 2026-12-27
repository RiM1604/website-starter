export const palettes = [
  { name: 'Golden hour', colors: ['#4B3059','#AF395A','#FA6843','#FFAE50','#FFDF91'] },
  { name: 'Tidal pool', colors: ['#122F40','#006C75','#4FB6AA','#B3E3CE','#E9F5BF'] },
  { name: 'Blue note', colors: ['#141830','#2B40AE','#557CFF','#A19BF5','#F9CDDF'] },
]

export function nextIndex(index: number) {
  return (index + 1) % palettes.length
}
