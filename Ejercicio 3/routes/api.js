/*
*
*
*       Complete the API routing below
*       
*       
*/

'use strict';

const mongoose = require('mongoose');

// Conectar a MongoDB
mongoose.connect(process.env.DB, { 
  useNewUrlParser: true, 
  useUnifiedTopology: true 
});

// Definir el esquema del libro
const bookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  comments: [String],
  commentcount: { type: Number, default: 0 }
});

const Book = mongoose.model('Book', bookSchema);

module.exports = function (app) {

  app.route('/api/books')
    .get(function (req, res){
      // Obtener todos los libros
      Book.find({})
        .select('title _id commentcount')
        .exec((err, books) => {
          if (err) return res.json({ error: 'could not retrieve books' });
          res.json(books);
        });
    })
    
    .post(function (req, res){
      let title = req.body.title;
      
      // Validar que el título exista
      if (!title) {
        return res.send('missing required field title');
      }
      
      // Crear nuevo libro
      const newBook = new Book({
        title: title,
        comments: [],
        commentcount: 0
      });
      
      newBook.save((err, savedBook) => {
        if (err) return res.json({ error: 'could not save book' });
        res.json({
          _id: savedBook._id,
          title: savedBook.title
        });
      });
    })
    
    .delete(function(req, res){
      // Eliminar todos los libros
      Book.deleteMany({}, (err) => {
        if (err) return res.json({ error: 'could not delete books' });
        res.send('complete delete successful');
      });
    });



  app.route('/api/books/:id')
    .get(function (req, res){
      let bookid = req.params.id;
      
      // Validar formato de ID de MongoDB
      if (!mongoose.Types.ObjectId.isValid(bookid)) {
        return res.send('no book exists');
      }
      
      // Buscar libro por ID
      Book.findById(bookid, (err, book) => {
        if (err || !book) {
          return res.send('no book exists');
        }
        res.json({
          _id: book._id,
          title: book.title,
          comments: book.comments
        });
      });
    })
    
    .post(function(req, res){
      let bookid = req.params.id;
      let comment = req.body.comment;
      
      // Validar que el comentario exista
      if (!comment) {
        return res.send('missing required field comment');
      }
      
      // Validar formato de ID de MongoDB
      if (!mongoose.Types.ObjectId.isValid(bookid)) {
        return res.send('no book exists');
      }
      
      // Buscar libro y agregar comentario
      Book.findById(bookid, (err, book) => {
        if (err || !book) {
          return res.send('no book exists');
        }
        
        book.comments.push(comment);
        book.commentcount = book.comments.length;
        
        book.save((err, updatedBook) => {
          if (err) return res.json({ error: 'could not update book' });
          res.json({
            _id: updatedBook._id,
            title: updatedBook.title,
            comments: updatedBook.comments
          });
        });
      });
    })
    
    .delete(function(req, res){
      let bookid = req.params.id;
      
      // Validar formato de ID de MongoDB
      if (!mongoose.Types.ObjectId.isValid(bookid)) {
        return res.send('no book exists');
      }
      
      // Eliminar libro por ID
      Book.findByIdAndDelete(bookid, (err, book) => {
        if (err || !book) {
          return res.send('no book exists');
        }
        res.send('delete successful');
      });
    });
  
};