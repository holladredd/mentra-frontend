from PIL import Image
import numpy as np

try:
    # Load original logo
    img = Image.open('/home/dr3dd/Documents/WorkProjects/mentra/mentra-frontend/public/logo.png').convert('RGBA')
    data = np.array(img)

    # White threshold (make white background transparent)
    white_mask = (data[:, :, 0] > 240) & (data[:, :, 1] > 240) & (data[:, :, 2] > 240)
    data[white_mask] = [0, 0, 0, 0]

    # Find columns with non-transparent pixels
    non_transparent = ~white_mask
    cols_with_content = np.any(non_transparent, axis=0)
    
    # Find the first column with content (start of the logo)
    first_col = np.argmax(cols_with_content)
    
    # Find the end of the logo (before the text starts)
    in_logo = True
    end_logo_col = first_col
    for i in range(first_col, len(cols_with_content)):
        if cols_with_content[i]:
            if not in_logo:
                # We found the text!
                break
            end_logo_col = i
        else:
            in_logo = False

    # Add a little padding
    end_logo_col = min(end_logo_col + 5, data.shape[1])
    first_col = max(first_col - 5, 0)

    # Crop out just the left side
    cropped_data = data[:, first_col:end_logo_col]

    # Find bounding box of cropped to trim top/bottom
    rows_with_content = np.any(cropped_data[:, :, 3] > 0, axis=1)
    first_row = np.argmax(rows_with_content)
    last_row = len(rows_with_content) - np.argmax(rows_with_content[::-1])

    first_row = max(first_row - 5, 0)
    last_row = min(last_row + 5, cropped_data.shape[0])

    # Final crop
    final_data = cropped_data[first_row:last_row, :]

    result = Image.fromarray(final_data, 'RGBA')
    result.save('/home/dr3dd/Documents/WorkProjects/mentra/mentra-frontend/public/icon.png', 'PNG')
    print(f'Success! Saved icon.png. Size: {result.size}')
except Exception as e:
    print(f'Error: {e}')
