from midiutil import MIDIFile

# Create a MIDI file with one track
midi = MIDIFile(1)

# Add track name and tempo
midi.addTrackName(0, 0, "Piano Chords and Melody")
midi.addTempo(0, 0, 120)

# Define chord notes (MIDI pitch numbers)
chords = [
    [60, 64, 67],  # C major (C4, E4, G4)
    [65, 69, 72],  # F major (F4, A4, C5)
    [67, 71, 74],  # G major (G4, B4, D5)
    [60, 64, 67]   # C major again
]

# Simple melody notes
melody = [72, 74, 76, 72]  # C5, D5, E5, C5

# For 16 bars, repeat the 4-chord progression 4 times
current_time = 0
for bar in range(16):
    chord_index = bar % 4
    # Add chord (duration 4 beats)
    for pitch in chords[chord_index]:
        midi.addNote(0, 0, pitch, current_time, 4, 100)
    # Add melody notes (4 notes per bar, each 1 beat)
    for i, pitch in enumerate(melody):
        midi.addNote(0, 0, pitch, current_time + i, 1, 80)
    current_time += 4

# Write to MIDI file
with open("generated_music.mid", "wb") as midi_file:
    midi.writeFile(midi_file)

print("MIDI file 'generated_music.mid' created successfully!")