import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, User, PlusCircle, Trash2, Edit2, LogOut, CheckCircle, AlertCircle, FileText, Image as ImageIcon, Video, MapPin, Calendar, X, Loader2 } from 'lucide-react';
import { supabase } from '../supabaseClient';

const MediaUploadPanel = ({ isOpen, onClose, onGalleryUpdate }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Form Fields
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('JCB');
  const [location, setLocation] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [mediaType, setMediaType] = useState('image'); // image or video
  const [selectedFile, setSelectedFile] = useState(null);
  const [filePreview, setFilePreview] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');

  // Editing state
  const [editingItem, setEditingItem] = useState(null);

  // Gallery items loaded from Supabase
  const [customUploads, setCustomUploads] = useState([]);

  useEffect(() => {
    // Check if session exists (could use a simple sessionStorage/localStorage check)
    const activeSession = sessionStorage.getItem('kaloba_admin_session');
    if (activeSession === 'active') {
      setIsLoggedIn(true);
    }
    loadCustomUploads();
  }, []);

  const loadCustomUploads = async () => {
    try {
      const { data, error } = await supabase
        .from('media')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Error fetching media:', error);
      } else if (data) {
        setCustomUploads(data);
      }
    } catch (e) {
      console.error('Error loading media from Supabase:', e);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setLoginError('');
    try {
      // First check local hardcoded fallback just in case DB is empty
      if (username.toLowerCase().trim() === 'rohit' && password === '12345') {
        setIsLoggedIn(true);
        sessionStorage.setItem('kaloba_admin_session', 'active');
      } else {
        const { data, error } = await supabase
          .from('admins')
          .select('*')
          .eq('username', username.trim())
          .eq('password', password)
          .single();

        if (data) {
          setIsLoggedIn(true);
          sessionStorage.setItem('kaloba_admin_session', 'active');
        } else {
          setLoginError('Invalid Username or Password. Please try again.');
        }
      }
    } catch (error) {
      // If table doesn't exist, fallback to hardcoded
      if (username.toLowerCase().trim() === 'rohit' && password === '12345') {
        setIsLoggedIn(true);
        sessionStorage.setItem('kaloba_admin_session', 'active');
      } else {
        setLoginError('Invalid Username or Password. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    sessionStorage.removeItem('kaloba_admin_session');
  };

  // Convert uploaded file to preview and store file object
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Supabase allows larger files, set to 50MB for video, 10MB for image
    const maxSize = mediaType === 'video' ? 50 * 1024 * 1024 : 10 * 1024 * 1024;
    const sizeLabel = mediaType === 'video' ? '50MB' : '10MB';

    if (file.size > maxSize) {
      setFormError(`File size is too large. Max ${sizeLabel} allowed.`);
      return;
    }

    setSelectedFile(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setFilePreview(reader.result);
      setFormError('');
    };
    reader.onerror = () => {
      setFormError('Failed to read file.');
    };
    reader.readAsDataURL(file);
  };

  const handleAddMedia = async (e) => {
    e.preventDefault();
    if (!title || !location || !date) {
      setFormError('Please fill in all details (Title, Location, Date).');
      return;
    }

    let mediaUrl = urlInput;
    setIsLoading(true);
    setFormError('');

    try {
      if (selectedFile) {
        const fileExt = selectedFile.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
        const filePath = `${mediaType}s/${fileName}`;

        const { error: uploadError } = await supabase.storage
          .from('Field Image')
          .upload(filePath, selectedFile);

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('Field Image')
          .getPublicUrl(filePath);

        mediaUrl = publicUrlData.publicUrl;
      }

      if (!mediaUrl && !editingItem) {
        setFormError(
          mediaType === 'image'
            ? 'Please upload an image file or paste an image URL.'
            : 'Please upload a video file or paste a video URL.'
        );
        setIsLoading(false);
        return;
      }

      if (editingItem && !selectedFile && !urlInput) {
        mediaUrl = editingItem.url;
      }

      const mediaData = {
        title,
        type: mediaType,
        url: mediaUrl,
        category,
        location,
        date
      };

      if (editingItem) {
        const { error: updateError } = await supabase
          .from('media')
          .update(mediaData)
          .eq('id', editingItem.id);
        if (updateError) throw updateError;
        setFormSuccess('Media details updated successfully!');
      } else {
        const { error: insertError } = await supabase
          .from('media')
          .insert([mediaData]);
        if (insertError) throw insertError;
        setFormSuccess('New media uploaded to Live Gallery!');
      }

      await loadCustomUploads();
      onGalleryUpdate();

      // Reset Form
      setTitle('');
      setLocation('');
      setUrlInput('');
      setFilePreview('');
      setSelectedFile(null);
      setEditingItem(null);
      setFormError('');

      setTimeout(() => {
        setFormSuccess('');
      }, 3000);
    } catch (error) {
      console.error(error);
      setFormError('An error occurred while saving the media: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteItem = async (id) => {
    if (window.confirm('Are you sure you want to delete this media item? It will instantly be removed from the gallery.')) {
      try {
        const { error } = await supabase.from('media').delete().eq('id', id);
        if (error) throw error;
        await loadCustomUploads();
        onGalleryUpdate();
      } catch (e) {
        console.error(e);
        alert('Failed to delete media: ' + e.message);
      }
    }
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setTitle(item.title);
    setCategory(item.category);
    setLocation(item.location);
    setDate(item.date);
    setMediaType(item.type);
    
    // Check if it's a supabase URL or Base64 (legacy)
    if (item.url.startsWith('data:')) {
      setFilePreview(item.url);
      setUrlInput('');
    } else {
      setUrlInput(item.url);
      setFilePreview('');
    }
    setSelectedFile(null);
  };

  const cancelEdit = () => {
    setEditingItem(null);
    setTitle('');
    setLocation('');
    setUrlInput('');
    setFilePreview('');
    setSelectedFile(null);
    setFormError('');
  };

  const categories = ['JCB', 'Poclain', 'Farm Pond', 'Blasting', 'Government Work', 'Transport', 'Well Digging'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-construction-dark/95 backdrop-blur-md overflow-y-auto">
          
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-construction-lightGray rounded-2xl w-full max-w-4xl border border-construction-yellow/20 overflow-hidden shadow-2xl relative flex flex-col md:flex-row my-8"
          >
            {/* Close Modal Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-construction-dark hover:bg-construction-yellow hover:text-construction-dark text-white p-2 rounded-full transition-colors z-50"
            >
              <X size={20} />
            </button>

            {/* Left Box: Logo & Branding Banner */}
            <div className="bg-gradient-to-br from-construction-dark to-gray-900 md:w-1/3 p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-gray-800 text-center md:text-left">
              <div>
                <span className="bg-construction-yellow text-construction-dark text-[10px] font-black uppercase px-2.5 py-1 rounded tracking-widest inline-block mb-3">
                  Secure Admin Area
                </span>
                <h4 className="text-2xl font-black text-white uppercase tracking-tight">
                  Owner Dashboard
                </h4>
                <p className="text-xs sm:text-sm text-gray-400 mt-2 leading-relaxed">
                  Welcome to RK Construction Media Management Panel. Log in to upload newest project photos and working videos.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-gray-800 hidden md:block">
                <div className="flex items-center gap-2 text-xs text-gray-500 font-extrabold uppercase tracking-widest">
                  <Lock size={12} className="text-construction-yellow" />
                  <span>Authorized Personnel Only</span>
                </div>
              </div>
            </div>

            {/* Right Box: Content Panels */}
            <div className="flex-1 p-6 sm:p-8 max-h-[85vh] overflow-y-auto">
              {!isLoggedIn ? (
                /* Login screen */
                <form onSubmit={handleLogin} className="space-y-6 pt-6">
                  <h3 className="text-xl font-black text-white uppercase tracking-wider text-center">
                    Enter Credentials
                  </h3>
                  
                  {loginError && (
                    <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg flex items-center gap-2 text-sm font-semibold">
                      <AlertCircle size={18} />
                      <span>{loginError}</span>
                    </div>
                  )}

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-400 font-extrabold mb-1">
                        Username
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                          type="text"
                          required
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          placeholder="e.g. Rohit"
                          className="w-full bg-construction-dark border border-gray-850 focus:border-construction-yellow text-white rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-400 font-extrabold mb-1">
                        Password
                      </label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                        <input
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="•••••"
                          className="w-full bg-construction-dark border border-gray-850 focus:border-construction-yellow text-white rounded-lg pl-10 pr-4 py-3 text-sm focus:outline-none transition-all"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-construction-yellow hover:bg-construction-yellowHover text-construction-dark font-extrabold py-3.5 rounded-lg shadow-lg tracking-wider uppercase text-sm transition-transform hover:-translate-y-0.5"
                  >
                    Login to Dashboard
                  </button>
                </form>
              ) : (
                /* Admin Dashboard panel content */
                <div className="space-y-8">
                  {/* Dashboard Header Bar */}
                  <div className="flex items-center justify-between border-b border-gray-800 pb-4">
                    <div>
                      <h4 className="text-lg font-black text-white uppercase">
                        Welcome, Rohit Karle
                      </h4>
                      <p className="text-xs text-gray-400">Manage live website gallery media</p>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="bg-transparent border border-red-500/30 hover:bg-red-500/10 text-red-400 font-extrabold text-xs px-3.5 py-2 rounded-md transition-colors flex items-center gap-1.5"
                    >
                      <LogOut size={14} />
                      <span>Logout</span>
                    </button>
                  </div>

                  {/* Form Component: Add or Edit item */}
                  <form onSubmit={handleAddMedia} className="bg-construction-dark p-6 rounded-2xl border border-gray-800/80 space-y-4">
                    <h5 className="font-black text-sm uppercase tracking-wider text-construction-yellow flex items-center gap-2">
                      <PlusCircle size={18} />
                      <span>{editingItem ? 'Edit Media Details' : 'Upload New Work Photo/Video'}</span>
                    </h5>

                    {formError && (
                      <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-3 rounded-lg flex items-center gap-2 text-xs font-semibold">
                        <AlertCircle size={16} />
                        <span>{formError}</span>
                      </div>
                    )}

                    {formSuccess && (
                      <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-3 rounded-lg flex items-center gap-2 text-xs font-semibold">
                        <CheckCircle size={16} />
                        <span>{formSuccess}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Media Title */}
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-gray-400 font-extrabold mb-1">
                          Project/Work Title
                        </label>
                        <input
                          type="text"
                          required
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="e.g. Deep Well Digging in Hard Rock"
                          className="w-full bg-construction-lightGray border border-gray-800 focus:border-construction-yellow text-white rounded-lg px-4 py-2.5 text-xs sm:text-sm focus:outline-none transition-all"
                        />
                      </div>

                      {/* Work Category */}
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-gray-400 font-extrabold mb-1">
                          Work Category
                        </label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full bg-construction-lightGray border border-gray-800 focus:border-construction-yellow text-white rounded-lg px-4 py-2.5 text-xs sm:text-sm focus:outline-none transition-all"
                        >
                          {categories.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Project Location */}
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-gray-400 font-extrabold mb-1">
                          Project Location
                        </label>
                        <input
                          type="text"
                          required
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder="e.g. Jamkhed Town"
                          className="w-full bg-construction-lightGray border border-gray-800 focus:border-construction-yellow text-white rounded-lg px-4 py-2.5 text-xs sm:text-sm focus:outline-none transition-all"
                        />
                      </div>

                      {/* Upload Date */}
                      <div>
                        <label className="block text-xs uppercase tracking-widest text-gray-400 font-extrabold mb-1">
                          Upload Date
                        </label>
                        <input
                          type="date"
                          required
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-construction-lightGray border border-gray-800 focus:border-construction-yellow text-white rounded-lg px-4 py-2.5 text-xs sm:text-sm focus:outline-none transition-all"
                        />
                      </div>
                    </div>

                    {/* Media Type Toggle */}
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-400 font-extrabold mb-2">
                        Media Type
                      </label>
                      <div className="flex gap-4">
                        <label className="flex items-center gap-2 text-xs sm:text-sm text-white cursor-pointer">
                          <input
                            type="radio"
                            name="mediaType"
                            checked={mediaType === 'image'}
                            onChange={() => setMediaType('image')}
                            className="accent-construction-yellow"
                          />
                          <ImageIcon size={16} className="text-gray-400" />
                          <span>Photo</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs sm:text-sm text-white cursor-pointer">
                          <input
                            type="radio"
                            name="mediaType"
                            checked={mediaType === 'video'}
                            onChange={() => setMediaType('video')}
                            className="accent-construction-yellow"
                          />
                          <Video size={16} className="text-gray-400" />
                          <span>Working Video</span>
                        </label>
                      </div>
                    </div>

                    {/* File Picker or URL Input */}
                    <div className="pt-2">
                      {mediaType === 'image' ? (
                        <div className="space-y-3">
                          <div>
                            <label className="block text-xs uppercase tracking-widest text-gray-400 font-extrabold mb-1">
                              Upload Local Image File (Max 2MB)
                            </label>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleFileChange}
                              className="w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-extrabold file:bg-construction-lightGray file:text-white hover:file:bg-gray-800 cursor-pointer"
                            />
                          </div>

                          <div className="flex items-center my-2">
                            <hr className="flex-1 border-gray-800" />
                            <span className="px-3 text-xs text-gray-500 font-black">OR</span>
                            <hr className="flex-1 border-gray-800" />
                          </div>

                          <div>
                            <label className="block text-xs uppercase tracking-widest text-gray-400 font-extrabold mb-1">
                              Paste Public Image URL
                            </label>
                            <input
                              type="url"
                              value={urlInput}
                              onChange={(e) => setUrlInput(e.target.value)}
                              placeholder="https://example.com/construction.jpg"
                              className="w-full bg-construction-lightGray border border-gray-800 focus:border-construction-yellow text-white rounded-lg px-4 py-2.5 text-xs sm:text-sm focus:outline-none transition-all"
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <div>
                            <label className="block text-xs uppercase tracking-widest text-gray-400 font-extrabold mb-1">
                              Upload Local Video File (Max 4MB)
                            </label>
                            <input
                              type="file"
                              accept="video/*"
                              onChange={handleFileChange}
                              className="w-full text-xs text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-extrabold file:bg-construction-lightGray file:text-white hover:file:bg-gray-800 cursor-pointer"
                            />
                          </div>

                          <div className="flex items-center my-2">
                            <hr className="flex-1 border-gray-800" />
                            <span className="px-3 text-xs text-gray-500 font-black">OR</span>
                            <hr className="flex-1 border-gray-800" />
                          </div>

                          <div>
                            <label className="block text-xs uppercase tracking-widest text-gray-400 font-extrabold mb-1">
                              Paste Public Video URL (MP4 format)
                            </label>
                            <input
                              type="url"
                              value={urlInput}
                              onChange={(e) => setUrlInput(e.target.value)}
                              placeholder="https://assets.mixkit.co/videos/preview/video.mp4"
                              className="w-full bg-construction-lightGray border border-gray-800 focus:border-construction-yellow text-white rounded-lg px-4 py-2.5 text-xs sm:text-sm focus:outline-none transition-all"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Preview Box */}
                    {(filePreview || urlInput) && (
                      <div className="mt-4 p-4 bg-construction-lightGray rounded-xl border border-gray-800/80 max-w-sm">
                        <span className="text-[10px] text-gray-500 uppercase font-black tracking-widest block mb-2">
                          Live Preview
                        </span>
                        {mediaType === 'image' ? (
                          <img
                            src={filePreview || urlInput}
                            alt="preview"
                            className="rounded-lg aspect-video object-cover w-full h-auto bg-black"
                            onError={() => setFormError('Unable to render image. Verify URL.')}
                          />
                        ) : (
                          <video
                            src={filePreview || urlInput}
                            controls
                            className="rounded-lg aspect-video object-cover w-full h-auto bg-black"
                          />
                        )}
                      </div>
                    )}

                    {/* Submit Actions */}
                    <div className="pt-4 flex gap-3">
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="flex-1 bg-construction-yellow hover:bg-construction-yellowHover text-construction-dark font-black py-3 rounded-lg text-xs sm:text-sm uppercase tracking-wider transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {isLoading && <Loader2 size={18} className="animate-spin" />}
                        {editingItem ? 'Save Updates' : 'Add to live gallery'}
                      </button>
                      
                      {editingItem && (
                        <button
                          type="button"
                          onClick={cancelEdit}
                          className="px-5 bg-transparent border border-gray-700 text-gray-400 hover:text-white py-3 rounded-lg text-xs sm:text-sm font-black uppercase tracking-wider transition-colors"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </form>

                  {/* List of Custom Uploads (Manage Gallery) */}
                  <div className="space-y-4">
                    <h5 className="font-black text-sm uppercase tracking-wider text-white">
                      Manage Uploaded Media ({customUploads.length})
                    </h5>

                    <div className="space-y-3">
                      {customUploads.map((item) => (
                        <div
                          key={item.id}
                          className="bg-construction-dark border border-gray-800/80 p-4 rounded-xl flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            {/* Preview Thumbnail */}
                            <div className="w-14 h-10 rounded overflow-hidden shrink-0 bg-black">
                              <img
                                src={item.type === 'video' ? '../src/assets/img7.png' : item.url}
                                alt="thumb"
                                className="w-full h-full object-cover"
                              />
                            </div>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="bg-construction-yellow/10 text-construction-yellow font-extrabold text-[9px] uppercase px-1.5 py-0.5 rounded tracking-wider">
                                  {item.category}
                                </span>
                                <span className="text-gray-500 font-extrabold text-[9px] uppercase">
                                  {item.type}
                                </span>
                              </div>
                              <h6 className="font-extrabold text-xs sm:text-sm text-white uppercase truncate mt-0.5">
                                {item.title}
                              </h6>
                              <div className="flex items-center gap-3 text-[10px] text-gray-500 mt-0.5">
                                <span className="flex items-center gap-0.5">
                                  <MapPin size={10} />
                                  {item.location}
                                </span>
                                <span className="flex items-center gap-0.5">
                                  <Calendar size={10} />
                                  {item.date}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              onClick={() => handleEditItem(item)}
                              className="text-gray-400 hover:text-construction-yellow p-2 hover:bg-construction-lightGray rounded transition-colors"
                              title="Edit item"
                            >
                              <Edit2 size={16} />
                            </button>
                            <button
                              onClick={() => handleDeleteItem(item.id)}
                              className="text-gray-400 hover:text-red-500 p-2 hover:bg-red-500/10 rounded transition-colors"
                              title="Delete item"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}

                      {customUploads.length === 0 && (
                        <div className="text-center py-8 bg-construction-dark border border-dashed border-gray-800 rounded-xl">
                          <FileText className="mx-auto text-gray-600 mb-2" size={32} />
                          <p className="text-xs text-gray-500 font-semibold">
                            No custom owner uploads yet. Seed items are currently showing.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default MediaUploadPanel;