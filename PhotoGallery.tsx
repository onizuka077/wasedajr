import React, { useState, useRef } from 'react';

const initialPhotos = [
    "https://picsum.photos/seed/baseball1/600/400",
    "https://picsum.photos/seed/baseball2/600/400",
    "https://picsum.photos/seed/baseball3/600/400",
    "https://picsum.photos/seed/baseball4/600/400",
    "https://picsum.photos/seed/baseball5/600/400",
    "https://picsum.photos/seed/baseball6/600/400",
    "https://picsum.photos/seed/baseball7/600/400",
    "https://picsum.photos/seed/baseball8/600/400",
];

const PhotoGallery: React.FC = () => {
    const [photos, setPhotos] = useState<string[]>(initialPhotos);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = event.target.files;
        if (!files || files.length === 0) return;

        const filePromises = Array.from(files).map(file => {
            return new Promise<string>((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = e => {
                    if (e.target?.result) {
                        resolve(e.target.result as string);
                    } else {
                        reject(new Error('Failed to read file'));
                    }
                };
                reader.onerror = reject;
                // FIX: Cast `file` to `Blob` to fix an issue where TypeScript infers `file` as `unknown`
                // when iterating over a FileList, causing a type mismatch with `readAsDataURL`.
                reader.readAsDataURL(file as Blob);
            });
        });

        Promise.all(filePromises)
            .then(newPhotos => {
                setPhotos(newPhotos); // Replace existing photos with new ones
            })
            .catch(error => console.error("Error reading files:", error));
        
        // Clear the file input value to allow re-uploading the same file
        event.target.value = '';
    };

    const handleDeletePhoto = (indexToDelete: number) => {
        setPhotos(currentPhotos => currentPhotos.filter((_, index) => index !== indexToDelete));
    };

    const handleReset = () => {
        setPhotos(initialPhotos);
    };

    return (
        <section id="gallery" className="mb-16">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <h2 className="text-3xl font-bold text-[#6B1C23] pb-2 border-b-4 border-[#6B1C23] flex-shrink-0">活動写真</h2>
                <div className="flex gap-2 self-end sm:self-center">
                    <button
                        onClick={handleUploadClick}
                        className="bg-[#6B1C23] text-white font-semibold px-4 py-2 rounded-md transition-colors duration-300 hover:bg-[#4B0C13] text-sm"
                    >
                        写真をアップロード
                    </button>
                    <button
                        onClick={handleReset}
                        className="bg-gray-200 text-gray-700 font-semibold px-4 py-2 rounded-md transition-colors duration-300 hover:bg-gray-300 text-sm"
                    >
                        リセット
                    </button>
                </div>
            </div>
            <input
                type="file"
                ref={fileInputRef}
                multiple
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
                aria-hidden="true"
            />
            {photos.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {photos.map((photo, index) => (
                        <div key={index} className="relative overflow-hidden rounded-lg shadow-lg group">
                            <img
                                src={photo}
                                alt={`Waseda Jr. activity ${index + 1}`}
                                className="w-full h-full object-cover aspect-video transition-transform duration-300 ease-in-out group-hover:scale-110"
                            />
                            <button
                                onClick={() => handleDeletePhoto(index)}
                                aria-label={`${index + 1}枚目の写真を削除`}
                                className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-7 h-7 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-black/80 focus:opacity-100"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center text-gray-500 py-16 border-2 border-dashed rounded-lg">
                    <p>写真がありません。</p>
                    <p className="mt-2">「写真をアップロード」ボタンをクリックして、写真を追加してください。</p>
                </div>
            )}
        </section>
    );
};

export default PhotoGallery;