/*
    Save_for_Web_Delete_Original.jsx

    Photoshop > File > Scripts > Browse...
    - Exports the active JPG/JPEG or PNG document using Save for Web (Legacy).
    - Saves beside the original, retaining the original filename and extension.
    - JPG/JPEG uses quality 100; PNG uses PNG-24.
    - Verifies the exported file before replacing the original.
    - Shows a success message for about 1 second, then closes the document
      without saving any changes made to the open Photoshop document.
*/

#target photoshop

(function () {
    if (app.documents.length === 0) {
        alert("Open a JPG or PNG photo first.");
        return;
    }

    var doc = app.activeDocument;
    var originalFile = doc.fullName;
    var originalName = originalFile.name;
    var folder = originalFile.parent;
    var extension = originalName.substring(originalName.lastIndexOf(".") + 1).toLowerCase();

    if (extension !== "jpg" && extension !== "jpeg" && extension !== "png") {
        alert("This script supports JPG, JPEG, and PNG files only.");
        return;
    }

    var baseName = originalName.substring(0, originalName.lastIndexOf("."));
    var tempExtension = extension;
    var stamp = (new Date()).getTime();
    var tempFile = new File(folder.fsName + "/" + baseName + "__saveforweb_" + stamp + "." + tempExtension);
    var backupFile = new File(folder.fsName + "/" + baseName + "__original_" + stamp + "." + extension);

    if (tempFile.exists || backupFile.exists) {
        alert("A temporary file with the required name already exists. Please run the script again.");
        return;
    }

    var exportSucceeded = false;

    try {
        var options = new ExportOptionsSaveForWeb();
        options.includeProfile = false;
        options.interlaced = false;

        if (extension === "jpg" || extension === "jpeg") {
            options.format = SaveDocumentType.JPEG;
            options.optimized = true;
            options.quality = 100;
            options.blur = 0;
            options.transparency = false;
        } else {
            options.format = SaveDocumentType.PNG;
            options.PNG8 = false;       // PNG-24
            options.transparency = true;
            options.interlaced = false;
        }

        doc.exportDocument(tempFile, ExportType.SAVEFORWEB, options);

        if (!tempFile.exists || tempFile.length <= 0) {
            throw new Error("Photoshop did not create a valid exported file.");
        }

        // Move the original aside first, so the export can take its exact filename.
        if (!originalFile.rename(backupFile.name)) {
            throw new Error("Could not move the original file aside. The original was not replaced.");
        }

        if (!tempFile.rename(originalName)) {
            // Restore the original if the new export cannot be put in its place.
            if (!backupFile.rename(originalName)) {
                throw new Error("The export could not be installed, and automatic restoration failed. Original backup: " + backupFile.fsName);
            }
            throw new Error("Could not replace the original file. The original has been restored.");
        }

        exportSucceeded = true;

        // Delete the old original only after the exported file is installed.
        if (backupFile.exists && !backupFile.remove()) {
            alert("Export completed, but the old original could not be deleted:\n" + backupFile.fsName);
        }

    } catch (e) {
        if (!exportSucceeded) {
            if (tempFile.exists) {
                try { tempFile.remove(); } catch (ignore1) {}
            }

            // If the original was moved and the replacement did not complete,
            // make one more attempt to restore it.
            if (backupFile.exists && !originalFile.exists) {
                try { backupFile.rename(originalName); } catch (ignore2) {}
            }
        }

        alert("Save for Web failed:\n" + e.message);
        return;
    }

    // Brief success notice, then close the active document without saving
    // any unsaved Photoshop-document changes.
    var successDialog = new Window("palette", "Save for Web");
    successDialog.orientation = "column";
    successDialog.alignChildren = ["fill", "center"];
    successDialog.margins = 18;
    successDialog.add("statictext", undefined, "Export successful!");
    successDialog.add("statictext", undefined, originalName);
    successDialog.show();
    $.sleep(1000);
    successDialog.close();

    try {
        doc.close(SaveOptions.DONOTSAVECHANGES);
    } catch (closeError) {
        alert("The export succeeded, but Photoshop could not close the document:\n" + closeError.message);
    }
})();
