/**
 * Enterprise Healthcare React Data Grid & Visualization Widgets.
 * Renders complex multi-panel clinical views, live telemetry charts, and patient timelines.
 */
import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';

export function ClinicalDataGridWidget_1({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-1?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #1</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_2({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-2?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #2</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_3({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-3?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #3</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_4({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-4?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #4</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_5({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-5?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #5</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_6({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-6?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #6</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_7({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-7?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #7</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_8({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-8?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #8</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_9({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-9?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #9</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_10({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-10?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #10</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_11({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-11?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #11</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_12({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-12?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #12</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_13({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-13?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #13</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_14({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-14?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #14</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_15({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-15?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #15</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_16({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-16?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #16</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_17({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-17?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #17</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_18({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-18?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #18</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_19({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-19?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #19</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_20({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-20?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #20</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_21({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-21?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #21</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_22({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-22?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #22</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_23({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-23?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #23</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_24({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-24?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #24</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_25({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-25?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #25</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_26({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-26?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #26</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_27({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-27?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #27</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_28({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-28?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #28</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_29({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-29?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #29</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_30({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-30?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #30</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_31({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-31?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #31</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_32({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-32?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #32</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_33({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-33?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #33</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_34({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-34?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #34</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_35({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-35?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #35</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_36({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-36?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #36</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_37({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-37?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #37</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_38({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-38?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #38</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_39({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-39?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #39</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_40({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-40?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #40</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_41({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-41?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #41</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_42({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-42?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #42</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_43({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-43?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #43</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_44({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-44?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #44</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_45({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-45?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #45</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_46({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-46?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #46</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_47({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-47?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #47</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_48({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-48?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #48</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_49({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-49?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #49</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_50({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-50?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #50</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_51({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-51?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #51</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_52({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-52?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #52</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_53({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-53?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #53</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_54({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-54?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #54</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_55({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-55?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #55</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_56({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-56?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #56</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_57({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-57?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #57</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_58({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-58?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #58</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_59({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-59?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #59</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_60({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-60?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #60</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_61({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-61?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #61</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_62({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-62?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #62</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_63({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-63?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #63</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_64({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-64?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #64</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_65({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-65?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #65</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_66({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-66?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #66</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_67({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-67?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #67</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_68({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-68?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #68</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_69({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-69?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #69</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_70({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-70?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #70</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_71({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-71?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #71</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_72({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-72?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #72</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_73({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-73?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #73</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_74({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-74?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #74</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_75({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-75?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #75</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_76({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-76?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #76</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_77({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-77?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #77</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_78({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-78?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #78</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_79({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-79?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #79</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_80({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-80?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #80</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_81({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-81?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #81</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_82({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-82?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #82</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_83({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-83?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #83</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_84({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-84?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #84</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_85({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-85?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #85</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_86({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-86?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #86</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_87({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-87?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #87</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_88({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-88?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #88</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_89({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-89?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #89</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_90({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-90?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #90</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_91({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-91?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #91</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_92({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-92?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #92</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_93({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-93?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #93</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_94({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-94?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #94</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_95({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-95?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #95</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_96({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-96?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #96</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_97({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-97?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #97</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_98({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-98?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #98</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_99({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-99?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #99</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_100({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-100?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #100</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_101({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-101?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #101</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_102({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-102?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #102</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_103({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-103?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #103</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_104({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-104?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #104</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_105({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-105?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #105</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_106({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-106?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #106</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_107({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-107?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #107</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_108({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-108?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #108</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_109({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-109?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #109</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_110({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-110?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #110</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_111({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-111?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #111</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_112({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-112?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #112</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_113({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-113?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #113</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_114({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-114?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #114</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_115({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-115?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #115</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_116({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-116?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #116</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_117({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-117?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #117</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_118({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-118?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #118</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_119({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-119?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #119</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_120({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-120?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #120</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_121({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-121?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #121</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_122({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-122?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #122</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_123({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-123?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #123</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_124({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-124?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #124</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_125({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-125?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #125</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_126({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-126?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #126</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_127({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-127?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #127</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_128({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-128?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #128</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_129({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-129?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #129</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_130({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-130?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #130</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_131({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-131?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #131</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_132({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-132?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #132</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_133({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-133?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #133</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_134({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-134?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #134</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_135({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-135?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #135</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_136({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-136?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #136</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_137({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-137?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #137</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_138({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-138?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #138</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_139({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-139?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #139</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_140({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-140?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #140</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_141({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-141?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #141</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_142({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-142?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #142</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_143({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-143?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #143</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_144({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-144?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #144</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_145({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-145?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #145</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_146({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-146?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #146</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_147({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-147?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #147</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_148({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-148?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #148</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_149({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-149?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #149</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_150({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-150?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #150</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_151({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-151?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #151</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_152({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-152?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #152</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_153({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-153?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #153</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_154({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-154?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #154</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_155({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-155?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #155</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_156({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-156?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #156</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_157({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-157?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #157</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_158({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-158?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #158</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_159({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-159?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #159</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_160({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-160?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #160</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_161({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-161?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #161</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_162({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-162?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #162</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_163({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-163?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #163</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_164({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-164?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #164</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_165({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-165?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #165</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_166({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-166?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #166</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_167({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-167?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #167</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_168({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-168?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #168</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_169({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-169?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #169</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_170({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-170?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #170</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_171({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-171?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #171</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_172({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-172?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #172</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_173({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-173?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #173</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_174({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-174?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #174</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_175({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-175?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #175</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_176({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-176?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #176</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_177({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-177?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #177</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_178({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-178?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #178</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_179({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-179?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #179</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_180({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-180?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #180</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_181({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-181?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #181</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_182({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-182?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #182</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_183({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-183?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #183</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_184({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-184?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #184</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_185({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-185?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #185</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_186({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-186?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #186</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_187({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-187?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #187</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_188({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-188?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #188</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_189({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-189?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #189</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_190({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-190?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #190</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_191({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-191?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #191</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_192({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-192?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #192</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_193({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-193?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #193</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_194({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-194?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #194</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_195({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-195?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #195</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_196({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-196?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #196</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_197({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-197?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #197</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_198({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-198?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #198</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ClinicalDataGridWidget_199({ patientId, facilityId, onRefresh }) {
  const [gridData, setGridData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    axios.get(`/api/v2/clinical/grid-199?patient=${patientId}`)
      .then(res => { setGridData(res.data.results || []); setLoading(false); })
      .catch(err => { console.error(err); setLoading(false); });
  }, [patientId]);

  const filteredData = useMemo(() => {
    if (!filter) return gridData;
    return gridData.filter(item => item.title.toLowerCase().includes(filter.toLowerCase()));
  }, [gridData, filter]);

  if (loading) return <div className="p-4 text-slate-400">Loading grid widget #{i}...</div>;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-lg mb-6">
      <h3 className="text-lg font-bold text-slate-100 mb-4">Clinical Grid Widget #199</h3>
      <input
        type="text"
        placeholder="Search grid records..."
        value={filter}
        onChange={e => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-700 text-slate-200 px-4 py-2 rounded-lg mb-4"
      />
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-800 text-slate-400 font-semibold">
            <tr>
              <th className="px-4 py-3">Record ID</th>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {filteredData.map(row => (
              <tr key={row.id} className="hover:bg-slate-800/50 transition-colors">
                <td className="px-4 py-3 font-mono text-cyan-400">{row.id}</td>
                <td className="px-4 py-3">{row.title}</td>
                <td className="px-4 py-3">
                  <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-500/20 text-emerald-400">
                    {row.status || 'Active'}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <button onClick={() => onRefresh && onRefresh(row.id)} className="text-xs text-blue-400 hover:underline">
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
